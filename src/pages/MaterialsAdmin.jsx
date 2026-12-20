import React, { useCallback, useEffect, useState } from 'react';
import '../styles/materials-admin.css';

const types = ['Вебинар', 'Лекция', 'Чек-лист', 'Презентация'];
const blank = () => ({ id: '', type: types[0], title: '', program: '', module: '', topic: '', teacher: '', length: '', source: '', available: true, cover: '', keywords: '', excerpt: '', href: '' });
const extraFields = [
  ['program', 'Программа'], ['module', 'Модуль'], ['topic', 'Тема'],
  ['teacher', 'Преподаватель'], ['length', 'Продолжительность / объём'],
  ['source', 'Источник'], ['cover', 'Код обложки'], ['keywords', 'Ключевые слова'],
  ['excerpt', 'Описание'], ['href', 'Ссылка на материал'],
];

async function api(path, options) {
  const response = await fetch(path, { ...options, headers: options?.body ? { 'Content-Type': 'application/json' } : undefined });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
  return result;
}

export default function MaterialsAdmin() {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [queryInput, setQueryInput] = useState('');
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [offset, setOffset] = useState(0);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [lastResponse, setLastResponse] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const limit = 20;

  const load = useCallback(() => setRefresh(value => value + 1), []);
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ limit: String(limit), offset: String(offset) });
    if (query) params.set('q', query);
    if (typeFilter) params.set('type', typeFilter);
    setLoading(true);
    fetch(`/api/materials?${params}`, { signal: controller.signal })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || `HTTP ${response.status}`);
        return data;
      })
      .then(data => { setRows(data.items); setTotal(data.total); setError(''); })
      .catch(cause => { if (cause.name !== 'AbortError') { setError(`Не удалось загрузить материалы: ${cause.message}`); setRows([]); setTotal(0); } })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [query, typeFilter, offset, refresh]);

  function setField(field, value) { setForm(current => ({ ...current, [field]: value })); }
  function newMaterial() { setForm(blank()); setEditing(false); setNotice(''); setError(''); document.getElementById('material-id')?.focus(); }
  async function editMaterial(id) {
    setBusy(true); setNotice(''); setError('');
    try {
      const item = await api(`/api/materials/${encodeURIComponent(id)}`);
      setForm(item); setEditing(true); setLastResponse({ method: 'GET', item });
      document.getElementById('material-title')?.focus();
    } catch (cause) { setError(cause.message); }
    finally { setBusy(false); }
  }
  async function save(event) {
    event.preventDefault(); setBusy(true); setNotice(''); setError('');
    const method = editing ? 'PUT' : 'POST';
    const path = editing ? `/api/materials/${encodeURIComponent(form.id)}` : '/api/materials';
    try {
      const item = await api(path, { method, body: JSON.stringify(form) });
      setForm(item); setEditing(true); setLastResponse({ method, item });
      setNotice(method === 'POST' ? 'Материал создан' : 'Материал обновлён');
      load();
    } catch (cause) { setError(cause.message); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!editing || !window.confirm(`Удалить материал «${form.title}»?`)) return;
    setBusy(true); setNotice(''); setError('');
    try {
      const result = await api(`/api/materials/${encodeURIComponent(form.id)}`, { method: 'DELETE' });
      setLastResponse({ method: 'DELETE', id: form.id, result });
      setNotice('Материал удалён'); setForm(blank()); setEditing(false);
      if (offset > 0 && rows.length === 1) setOffset(offset - limit); else load();
    } catch (cause) { setError(cause.message); }
    finally { setBusy(false); }
  }
  function search(event) { event.preventDefault(); setOffset(0); setQuery(queryInput.trim()); }

  return <main className="materials-admin">
    <header className="materials-admin__header">
      <div><p className="materials-admin__eyebrow">Локальный инструмент</p><h1>Проверка CRUD материалов</h1><p>Создавайте, открывайте, изменяйте и удаляйте записи в SQLite</p></div>
      <a href="/features/main/library.html">Открыть библиотеку</a>
    </header>
    <div className="materials-admin__layout">
      <section className="materials-admin__panel" aria-labelledby="materials-list-title">
        <div className="materials-admin__section-head"><h2 id="materials-list-title">Материалы <span>({total})</span></h2><button type="button" onClick={load} disabled={loading}>Обновить</button></div>
        <form className="materials-admin__search" role="search" onSubmit={search}>
          <label>Поиск<input value={queryInput} onChange={event => setQueryInput(event.target.value)} placeholder="Название, программа, тема…" /></label>
          <label>Тип<select value={typeFilter} onChange={event => { setTypeFilter(event.target.value); setOffset(0); }}><option value="">Все типы</option>{types.map(type => <option key={type}>{type}</option>)}</select></label>
          <button type="submit">Найти</button>
        </form>
        {loading && <p className="materials-admin__state" role="status">Загрузка…</p>}
        {!loading && !rows.length && <p className="materials-admin__state">Материалы не найдены.</p>}
        {!loading && <ul className="materials-admin__list">{rows.map(item => <li key={item.id}>
          <button type="button" className={editing && form.id === item.id ? 'is-selected' : ''} onClick={() => editMaterial(item.id)} disabled={busy}>
            <span className="materials-admin__row-title">{item.title}</span><span className="materials-admin__row-meta">{item.type} · {item.id}</span>
          </button>
        </li>)}</ul>}
        {total > limit && <div className="materials-admin__pages"><button type="button" disabled={offset === 0 || loading} onClick={() => setOffset(Math.max(0, offset - limit))}>Назад</button><span>{Math.floor(offset / limit) + 1} / {Math.ceil(total / limit)}</span><button type="button" disabled={offset + limit >= total || loading} onClick={() => setOffset(offset + limit)}>Далее</button></div>}
      </section>

      <section className="materials-admin__panel" aria-labelledby="material-form-title">
        <div className="materials-admin__section-head"><h2 id="material-form-title">{editing ? 'Редактировать материал' : 'Новый материал'}</h2><button type="button" onClick={newMaterial} disabled={busy}>Новая запись</button></div>
        <form className="materials-admin__form" onSubmit={save}>
          <fieldset className="materials-admin__fieldset" disabled={busy}>
          <div className="materials-admin__two"><label>ID *<input id="material-id" value={form.id} onChange={event => setField('id', event.target.value)} pattern="[A-Za-z0-9_-]+" maxLength="1000" required readOnly={editing} placeholder="new-lecture" /></label><label>Тип *<select value={form.type} onChange={event => setField('type', event.target.value)}>{types.map(type => <option key={type}>{type}</option>)}</select></label></div>
          <label>Название *<input id="material-title" value={form.title} onChange={event => setField('title', event.target.value)} maxLength="1000" required /></label>
          <label className="materials-admin__check"><input type="checkbox" checked={form.available} onChange={event => setField('available', event.target.checked)} />Доступен пользователю</label>
          <details open={editing}><summary>Остальные поля</summary><div className="materials-admin__extras">{extraFields.map(([field, label]) => <label key={field}>{label}{field === 'excerpt' ? <textarea value={form[field]} onChange={event => setField(field, event.target.value)} maxLength="1000" rows="3" /> : <input value={form[field]} onChange={event => setField(field, event.target.value)} maxLength="1000" />}</label>)}</div></details>
          <div className="materials-admin__actions"><button type="submit" disabled={busy}>{busy ? 'Сохранение…' : editing ? 'Сохранить изменения' : 'Создать материал'}</button>{editing && <button type="button" className="materials-admin__danger" disabled={busy} onClick={remove}>Удалить</button>}</div>
          </fieldset>
        </form>
        {notice && <p className="materials-admin__notice" role="status">{notice}</p>}
        {error && <p className="materials-admin__error" role="alert">{error}</p>}
        {lastResponse && <details className="materials-admin__response"><summary>Последний ответ API</summary><pre>{JSON.stringify(lastResponse, null, 2)}</pre></details>}
      </section>
    </div>
  </main>;
}
