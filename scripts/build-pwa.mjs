import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  }));
  return nested.flat();
}

const output = await files(dist);
const precache = output
  .map(path => '/' + relative(dist, path).split('\\').join('/'))
  .filter(path => path.startsWith('/features/main/') && path.endsWith('.html') ||
    path === '/index.html' || path === '/install.html' || path === '/offline.html' ||
    path.startsWith('/assets/') && /\.(?:js|css)$/.test(path) ||
    path.startsWith('/icons/') || path === '/manifest.webmanifest' || path === '/register-sw.js')
  .sort();
const digest = createHash('sha256');
for (const path of precache) {
  digest.update(path);
  digest.update(await readFile(join(dist, path.slice(1))));
}
const version = digest.digest('hex').slice(0, 12);
const worker = `const CACHE = 'lk-static-${version}';
const PAGES = 'lk-pages-${version}';
const PRECACHE = ${JSON.stringify(precache)};

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)));
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('lk-') && key !== CACHE && key !== PAGES).map(key => caches.delete(key)))),
    self.clients.claim(),
  ]));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(PAGES).then(cache => cache.put(request, copy)));
      }
      return response;
    }).catch(async () => (await caches.match(request)) || (await caches.match('/offline.html'))));
    return;
  }
  if (!/\\.(?:js|css|png|svg|jpg|jpeg|webp|woff2?|webmanifest)$/.test(url.pathname)) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
    }
    return response;
  })));
});
`;
await writeFile(join(dist, 'sw.js'), worker);
console.log(`PWA service worker: ${precache.length} precached files`);
