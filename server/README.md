# Локальный backend

Требуется Node.js 24.15 или новее. Используется встроенный модуль `node:sqlite`.

`npm run dev` запускает Node.js на `127.0.0.1:3001` и Vite на `127.0.0.1:5173`. Vite передаёт `/api/*` backend-серверу. Для просмотра готовой сборки: `npm run build`, затем `npm start`; страницы и API доступны на порту 3001.

Интерфейс проверки CRUD: `http://127.0.0.1:5173/features/main/materials-admin.html` при `npm run dev` или `http://127.0.0.1:3001/features/main/materials-admin.html` после сборки и `npm start`. Он работает с `data/lk.sqlite`; удаление и редактирование меняют настоящие локальные записи.

PWA: `public/manifest.webmanifest` задаёт название, иконки и адрес запуска. `npm run build` генерирует `dist/sw.js`; версия кеша вычисляется из содержимого файлов, поэтому после изменения манифеста, иконок или интерфейса новый service worker обновит кеш при следующем посещении. Уже открытые страницы доступны без сети, запросы `/api` требуют соединения. Для установки нужна публикация по HTTPS (локальный `localhost` тоже подходит для проверки).

API:

- `GET /api/health` — доступность сервера.
- `POST /api/login` с JSON `{ "email": "...", "password": "..." }` — проверка демовхода.
- `GET /api/state/:key` — `{ "value": ... }` из SQLite.
- `PUT /api/state/:key` с JSON `{ "value": ... }` — сохранение значения.
- `GET /api/material-types` — четыре допустимых типа материалов.
- `GET /api/materials` — список и поиск. Параметры: `q`, `type`, `teacher`, `program`, `available=true`, `limit` (до 100), `offset`. Ответ: `{ "items": [...], "total": 0 }`.
- `GET /api/materials/:id` — один материал.
- `POST /api/materials` — создание материала (JSON).
- `PUT /api/materials/:id` — полное обновление материала (JSON).
- `DELETE /api/materials/:id` — удаление материала.

Для создания обязательны `id` (латиница, цифры, `_`, `-`), `title` и `type` (`Вебинар`, `Лекция`, `Чек-лист`, `Презентация`). Остальные строковые поля: `program`, `module`, `topic`, `teacher`, `length`, `source`, `cover`, `keywords`, `excerpt`, `href`; `available` — логическое значение. API доступен только на локальном адресе `127.0.0.1`.

База находится в `data/lk.sqlite` и исключена из Git. Начальные карточки кабинета берутся из `src/data/*.json`, материалы — из `src/data/library-materials.js`. Существующие записи в базе при запуске не перезаписываются.
