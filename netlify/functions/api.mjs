import { getDatabase } from '@netlify/database';
import { materialTypes } from '../../server/materials.mjs';

export const config = { path: '/api/*' };

const fields = ['id', 'type', 'title', 'program', 'module', 'topic', 'teacher', 'length', 'source', 'available', 'cover', 'keywords', 'excerpt', 'href'];
const materialColumns = fields.join(', ');

function json(value, status = 200) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
}

async function body(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw { status: 415, message: 'Ожидается JSON' };
  const raw = await request.text();
  if (Buffer.byteLength(raw) > 1_000_000) throw { status: 413, message: 'Данные слишком большие' };
  try { return JSON.parse(raw); }
  catch { throw { status: 400, message: 'Некорректный JSON' }; }
}

function decoded(part, label) {
  try { return decodeURIComponent(part); }
  catch { throw { status: 400, message: `Некорректный ${label}` }; }
}

function pageNumber(value, fallback, max = Infinity) {
  const number = Number(value);
  return value && Number.isFinite(number) ? Math.min(max, Math.max(0, Math.trunc(number))) : fallback;
}

async function getMaterial(db, id) {
  const rows = await db.sql.unsafe(`SELECT ${materialColumns} FROM materials WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

async function listMaterials(db, params) {
  const clauses = [];
  const values = [];
  const q = params.get('q')?.trim() || '';
  if (q) {
    if (q.length > 200) throw { status: 400, message: 'Слишком длинный запрос' };
    values.push(q);
    const n = values.length;
    clauses.push(`(position(lower($${n}) in lower(title)) > 0 OR position(lower($${n}) in lower(program)) > 0 OR position(lower($${n}) in lower(topic)) > 0 OR position(lower($${n}) in lower(keywords)) > 0 OR position(lower($${n}) in lower(excerpt)) > 0)`);
  }
  const type = params.get('type');
  if (type) {
    if (!materialTypes.includes(type)) throw { status: 400, message: 'Неизвестный тип' };
    values.push(type); clauses.push(`type = $${values.length}`);
  }
  for (const field of ['teacher', 'program']) {
    if (params.get(field)) { values.push(params.get(field)); clauses.push(`${field} = $${values.length}`); }
  }
  if (params.get('available') === 'true') clauses.push('available = TRUE');
  const where = clauses.length ? ` WHERE ${clauses.join(' AND ')}` : '';
  const totalRows = await db.sql.unsafe(`SELECT COUNT(*)::integer AS count FROM materials${where}`, values);
  const limit = Math.max(1, pageNumber(params.get('limit'), 20, 100));
  const offset = pageNumber(params.get('offset'), 0);
  const items = await db.sql.unsafe(`SELECT ${materialColumns} FROM materials${where} ORDER BY sort_order ASC LIMIT $${values.length + 1} OFFSET $${values.length + 2}`, [...values, limit, offset]);
  return { items, total: totalRows[0].count };
}

async function handle(request) {
  const url = new URL(request.url);
  const method = request.method;
  const path = url.pathname;
  if (path === '/api/health' && method === 'GET') return json({ ok: true });
  if (path === '/api/login' && method === 'POST') {
    const credentials = await body(request);
    if (credentials?.email !== 'demo@example.com') return json({ error: 'invalid_login' }, 401);
    if (credentials?.password !== 'demo12345') return json({ error: 'invalid_password' }, 401);
    return json({ ok: true });
  }
  if (!path.startsWith('/api/')) return json({ error: 'Неизвестный API' }, 404);
  const db = getDatabase();
  if (path === '/api/material-types' && method === 'GET') return json({ items: materialTypes });
  if (path === '/api/materials') {
    if (method === 'GET') return json(await listMaterials(db, url.searchParams));
    if (method === 'POST') return json({ error: 'Изменение общей библиотеки в публичном демо отключено' }, 403);
    return json({ error: 'Метод не поддерживается' }, 405);
  }
  if (path.startsWith('/api/materials/')) {
    const id = decoded(path.slice('/api/materials/'.length), 'id');
    if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw { status: 400, message: 'Некорректный id' };
    if (method === 'GET') {
      const item = await getMaterial(db, id);
      return json(item ?? { error: 'Материал не найден' }, item ? 200 : 404);
    }
    if (method === 'PUT' || method === 'DELETE') return json({ error: 'Изменение общей библиотеки в публичном демо отключено' }, 403);
    return json({ error: 'Метод не поддерживается' }, 405);
  }
  if (path.startsWith('/api/state/')) {
    const key = decoded(path.slice('/api/state/'.length), 'ключ');
    if (!key || key.length > 200 || /[\x00-\x1f/]/.test(key)) throw { status: 400, message: 'Некорректный ключ' };
    if (method === 'GET') {
      const rows = await db.sql.unsafe('SELECT value_json FROM app_state WHERE key = $1', [key]);
      return json({ value: rows[0] ? JSON.parse(rows[0].value_json) : null });
    }
    if (method === 'PUT') return json({ error: 'Личные данные сохраняются в браузере' }, 403);
    return json({ error: 'Метод не поддерживается' }, 405);
  }
  return json({ error: 'Неизвестный API' }, 404);
}

export default async function api(request) {
  try { return await handle(request); }
  catch (error) {
    if (!error.status) console.error('API error:', error);
    return json({ error: error.status ? error.message : 'Ошибка сервера' }, error.status || 500);
  }
}
