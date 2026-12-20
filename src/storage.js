async function api(path, options) {
  const response = await fetch(path, options);
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error || 'Ошибка сервера');
    error.status = response.status;
    throw error;
  }
  return data;
}

function oldEntries() {
  if (!('indexedDB' in window)) return Promise.resolve([]);
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('lk-react', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('state');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const store = db.transaction('state').objectStore('state');
      const keys = store.getAllKeys();
      const values = store.getAll();
      values.onerror = keys.onerror = () => reject(keys.error || values.error);
      const finish = () => {
        if (keys.readyState !== 'done' || values.readyState !== 'done') return;
        resolve(keys.result.map((key, index) => [key, values.result[index]]));
        db.close();
      };
      values.onsuccess = finish;
      keys.onsuccess = finish;
    };
  });
}

let migration;
function ready() {
  migration ||= (async () => {
    const marker = await api('/api/state/__legacy_migrated');
    if (marker.value) return;
    let imported = true;
    try {
      for (const [key, value] of await oldEntries()) {
        const path = `/api/state/${encodeURIComponent(key)}`;
        const existing = await api(path);
        if (existing.value === null) await api(path, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ value }) });
      }
    } catch (error) {
      imported = false;
      console.warn('Не удалось перенести старые данные IndexedDB:', error);
    }
    if (imported) await api('/api/state/__legacy_migrated', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ value: true }) });
  })();
  return migration;
}

export async function get(key) {
  if (import.meta.env.PROD) {
    const value = localStorage.getItem(`lk:${key}`);
    if (value === null) return null;
    try { return JSON.parse(value); }
    catch { return null; }
  }
  await ready();
  return (await api(`/api/state/${encodeURIComponent(key)}`)).value;
}

export async function set(key, value) {
  if (import.meta.env.PROD) {
    localStorage.setItem(`lk:${key}`, JSON.stringify(value));
    return;
  }
  await ready();
  await api(`/api/state/${encodeURIComponent(key)}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ value }) });
}

export async function authenticate(email, password) {
  if (!import.meta.env.PROD) await ready();
  return api('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
}
