import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { readFile } from 'node:fs/promises';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, extname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const databasePath = resolve(process.env.LK_DB_PATH || join(root, 'data/lk.sqlite'));
const host = '127.0.0.1';
const port = Number(process.env.LK_PORT || 3001);
const login = 'demo@example.com';
const password = 'demo12345';

mkdirSync(dirname(databasePath), { recursive: true });
const db = new DatabaseSync(databasePath);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS state (
    key TEXT PRIMARY KEY,
    value_json TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) STRICT;
`);
const selectState = db.prepare('SELECT value_json FROM state WHERE key = ?');
const insertState = db.prepare('INSERT INTO state (key, value_json) VALUES (?, ?) ON CONFLICT(key) DO NOTHING');
const upsertState = db.prepare('INSERT INTO state (key, value_json) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = CURRENT_TIMESTAMP');

for (const page of ['learning-entry', 'learning-continue']) {
  for (const kind of ['webinars', 'programs']) {
    const key = `${page}-${kind}`;
    const value = JSON.parse(readFileSync(join(root, `src/data/${key}.json`), 'utf8'));
    insertState.run(key, JSON.stringify(value));
  }
}

function json(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  response.end(JSON.stringify(value));
}

async function body(request) {
  if (!request.headers['content-type']?.startsWith('application/json')) throw { status: 415, message: 'Ожидается JSON' };
  let bytes = 0;
  const chunks = [];
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > 1_000_000) throw { status: 413, message: 'Данные слишком большие' };
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw { status: 400, message: 'Некорректный JSON' }; }
}

async function staticFile(request, response, pathname) {
  if (!['GET', 'HEAD'].includes(request.method)) return json(response, 405, { error: 'Метод не поддерживается' });
  let name;
  try { name = decodeURIComponent(pathname); }
  catch { return json(response, 400, { error: 'Некорректный путь' }); }
  const target = resolve(dist, '.' + (name.endsWith('/') ? `${name}index.html` : name));
  const pathWithinDist = relative(dist, target);
  if (pathWithinDist.startsWith('..') || isAbsolute(pathWithinDist)) return json(response, 403, { error: 'Доступ запрещён' });
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };
  try {
    const bytes = await readFile(target);
    response.writeHead(200, { 'Content-Type': types[extname(target)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : bytes);
  } catch { json(response, 404, { error: 'Файл не найден. Запустите npm run build.' }); }
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${host}:${port}`);
    if (url.pathname === '/api/health' && request.method === 'GET') return json(response, 200, { ok: true });
    if (url.pathname === '/api/login' && request.method === 'POST') {
      const credentials = await body(request);
      if (credentials?.email !== login) return json(response, 401, { error: 'invalid_login' });
      if (credentials?.password !== password) return json(response, 401, { error: 'invalid_password' });
      return json(response, 200, { ok: true });
    }
    if (url.pathname.startsWith('/api/state/')) {
      let key;
      try { key = decodeURIComponent(url.pathname.slice('/api/state/'.length)); }
      catch { return json(response, 400, { error: 'Некорректный ключ' }); }
      if (!key || key.length > 200 || /[\x00-\x1f/]/.test(key)) return json(response, 400, { error: 'Некорректный ключ' });
      if (request.method === 'GET') {
        const row = selectState.get(key);
        return json(response, 200, { value: row ? JSON.parse(row.value_json) : null });
      }
      if (request.method === 'PUT') {
        const input = await body(request);
        if (!input || typeof input !== 'object' || !Object.hasOwn(input, 'value')) return json(response, 400, { error: 'Поле value обязательно' });
        upsertState.run(key, JSON.stringify(input.value));
        return json(response, 200, { value: input.value });
      }
      return json(response, 405, { error: 'Метод не поддерживается' });
    }
    if (url.pathname.startsWith('/api/')) return json(response, 404, { error: 'Неизвестный API' });
    return staticFile(request, response, url.pathname);
  } catch (error) {
    json(response, error.status || 500, { error: error.message || 'Ошибка сервера' });
  }
});

server.listen(port, host, () => console.log(`Backend: http://${host}:${port} | SQLite: ${databasePath}`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => { db.close(); process.exit(0); }));
