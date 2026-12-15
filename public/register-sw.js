if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', async () => {
    let updateRequested = false;
    let updateShown = false;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (updateRequested) {
        updateRequested = false;
        location.reload();
      }
    });

    try {
      const registration = await navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' });

      function showUpdate() {
        if (updateShown || !navigator.serviceWorker.controller || !registration.waiting) return;
        updateShown = true;

        const notice = document.createElement('div');
        notice.className = 'lk-update-notice';
        notice.setAttribute('role', 'status');
        notice.innerHTML = '<span>Доступна новая версия приложения</span><button type="button">Обновить</button>';
        const style = document.createElement('style');
        style.textContent = '.lk-update-notice{position:fixed;z-index:2147483647;right:16px;bottom:16px;display:flex;align-items:center;gap:16px;max-width:calc(100vw - 32px);padding:14px 16px;border:1px solid #dbe4f0;border-radius:12px;background:#fff;color:#222938;box-shadow:0 8px 28px #18263d26;font:14px/1.4 Arial,sans-serif}.lk-update-notice button{flex:none;border:0;border-radius:8px;padding:9px 14px;background:#1c5fa6;color:#fff;font:600 14px/1.4 Arial,sans-serif;cursor:pointer}.lk-update-notice button:focus-visible{outline:2px solid #1c5fa6;outline-offset:3px}@media(max-width:480px){.lk-update-notice{left:16px;right:16px;flex-wrap:wrap;justify-content:space-between}}';
        notice.querySelector('button').addEventListener('click', event => {
          if (!registration.waiting) return location.reload();
          updateRequested = true;
          event.currentTarget.disabled = true;
          event.currentTarget.textContent = 'Обновляем…';
          registration.waiting.postMessage({ type: 'SKIP_WAITING' });
        });
        document.head.append(style);
        document.body.append(notice);
      }

      function watch(worker) {
        if (!worker) return;
        if (worker.state === 'installed') showUpdate();
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed') setTimeout(showUpdate, 0);
        });
      }

      registration.addEventListener('updatefound', () => watch(registration.installing));
      watch(registration.installing);
      showUpdate();

      const check = () => {
        if (!document.hidden) registration.update().catch(error => console.warn('Update check failed:', error));
      };
      document.addEventListener('visibilitychange', check);
      window.addEventListener('focus', check);
      setInterval(check, 10 * 60 * 1000);
      check();
    } catch (error) {
      console.warn('Service worker registration failed:', error);
    }
  });
}
