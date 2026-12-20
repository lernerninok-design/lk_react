import { libraryMaterials } from '../src/data/library-materials.js';

export const materialTypes = ['Вебинар', 'Лекция', 'Чек-лист', 'Презентация'];
const fields = ['id', 'type', 'title', 'program', 'module', 'topic', 'teacher', 'length', 'source', 'available', 'cover', 'keywords', 'excerpt', 'href'];

export function initializeMaterials(db) {
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS material_types (
      name TEXT PRIMARY KEY
    ) STRICT;
    CREATE TABLE IF NOT EXISTS materials (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL REFERENCES material_types(name),
      title TEXT NOT NULL,
      program TEXT NOT NULL DEFAULT '',
      module TEXT NOT NULL DEFAULT '',
      topic TEXT NOT NULL DEFAULT '',
      teacher TEXT NOT NULL DEFAULT '',
      length TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT '',
      available INTEGER NOT NULL DEFAULT 1 CHECK (available IN (0, 1)),
      cover TEXT NOT NULL DEFAULT '',
      keywords TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      href TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) STRICT;
    CREATE INDEX IF NOT EXISTS materials_type_idx ON materials(type);
    CREATE INDEX IF NOT EXISTS materials_program_idx ON materials(program);
  `);
  const insertType = db.prepare('INSERT INTO material_types(name) VALUES (?) ON CONFLICT DO NOTHING');
  for (const type of materialTypes) insertType.run(type);
  if (db.prepare("SELECT 1 FROM state WHERE key = 'materials_seeded_v1'").get()) return;
  const insert = db.prepare(`INSERT INTO materials (${fields.join(', ')}) VALUES (${fields.map(() => '?').join(', ')}) ON CONFLICT(id) DO NOTHING`);
  for (const item of libraryMaterials) insert.run(...fields.map(field => field === 'available' ? Number(item.available) : item[field] ?? ''));
  db.prepare("INSERT INTO state(key, value_json) VALUES ('materials_seeded_v1', 'true')").run();
}

export function validateMaterial(input, id) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw { status: 400, message: 'Ожидается объект материала' };
  const item = {};
  for (const field of fields) {
    const value = field === 'id' && id ? id : input[field];
    if (field === 'available') {
      if (value !== undefined && typeof value !== 'boolean') throw { status: 400, message: 'available должен быть логическим значением' };
      item[field] = Number(value ?? true);
    } else {
      if (value !== undefined && typeof value !== 'string') throw { status: 400, message: `Поле ${field} должно быть строкой` };
      item[field] = (value ?? '').trim();
      if (item[field].length > 1000) throw { status: 400, message: `Поле ${field} слишком длинное` };
    }
  }
  if (!item.id || !/^[a-zA-Z0-9_-]+$/.test(item.id)) throw { status: 400, message: 'Некорректный id' };
  if (!item.title || !materialTypes.includes(item.type)) throw { status: 400, message: 'Укажите title и допустимый type' };
  if (id && input.id && input.id !== id) throw { status: 400, message: 'id нельзя изменить' };
  return item;
}

export function materialRow(row) {
  return row && { ...row, available: Boolean(row.available) };
}

export function listMaterials(db, params) {
  const clauses = [];
  const values = [];
  const q = params.get('q')?.trim() || '';
  if (q) {
    if (q.length > 200) throw { status: 400, message: 'Слишком длинный запрос' };
    const pattern = `%${q.replace(/[\\%_]/g, '\\$&')}%`;
    clauses.push(`(title LIKE ? ESCAPE '\\' OR program LIKE ? ESCAPE '\\' OR topic LIKE ? ESCAPE '\\' OR keywords LIKE ? ESCAPE '\\' OR excerpt LIKE ? ESCAPE '\\')`);
    values.push(...Array(5).fill(pattern));
  }
  const type = params.get('type');
  if (type) { if (!materialTypes.includes(type)) throw { status: 400, message: 'Неизвестный тип' }; clauses.push('type = ?'); values.push(type); }
  for (const field of ['teacher', 'program']) if (params.get(field)) { clauses.push(`${field} = ?`); values.push(params.get(field)); }
  if (params.get('available') === 'true') clauses.push('available = 1');
  const where = clauses.length ? ` WHERE ${clauses.join(' AND ')}` : '';
  const total = db.prepare(`SELECT COUNT(*) AS count FROM materials${where}`).get(...values).count;
  const limit = Math.min(100, Math.max(1, Number(params.get('limit')) || 20));
  const offset = Math.max(0, Number(params.get('offset')) || 0);
  const items = db.prepare(`SELECT ${fields.join(', ')} FROM materials${where} ORDER BY created_at ASC, rowid ASC LIMIT ? OFFSET ?`).all(...values, limit, offset).map(materialRow);
  return { items, total };
}

export function createMaterial(db, item) {
  const existing = db.prepare('SELECT id FROM materials WHERE id = ?').get(item.id);
  if (existing) throw { status: 409, message: 'Материал с таким id уже существует' };
  db.prepare(`INSERT INTO materials (${fields.join(', ')}) VALUES (${fields.map(() => '?').join(', ')})`).run(...fields.map(field => item[field]));
  return getMaterial(db, item.id);
}

export function getMaterial(db, id) {
  return materialRow(db.prepare(`SELECT ${fields.join(', ')} FROM materials WHERE id = ?`).get(id));
}

export function updateMaterial(db, item) {
  if (!getMaterial(db, item.id)) return null;
  const editable = fields.filter(field => field !== 'id');
  db.prepare(`UPDATE materials SET ${editable.map(field => `${field} = ?`).join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).run(...editable.map(field => item[field]), item.id);
  return getMaterial(db, item.id);
}

export function deleteMaterial(db, id) {
  return db.prepare('DELETE FROM materials WHERE id = ?').run(id).changes > 0;
}
