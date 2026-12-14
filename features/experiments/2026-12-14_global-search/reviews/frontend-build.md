# Frontend build — глобальный поиск

## Source

- Пользовательские референсы suggestions.png и results.png, brief.md и последующие правки текста и состояний.
- Product HTML: features/main/search-results.html; React: src/components/Topbar.jsx, src/components/SearchContent.jsx, src/pages/SearchResults.jsx.

## Component hierarchy

- Topbar → поисковое поле → подсказки; SearchResults → форма → список SearchContent → Pagination.

## Design-system mapping

- Кнопка каталога и пагинация используют существующие компоненты. Иконки шапки и поиска сопоставлены с локальным индексом Figma и SVG-ассетами.

## Icon mapping

- Соответствия иконок перечислены в icon-map.json; временные встроенные SVG заменены локальными вариантами.
- Icon verification: PASS

## Layout decisions

- Поиск доступен из общей шапки; страница выдачи использует тот же источник демонстрационных результатов.

## Verification

- React SSR и Vite build проверены; текст выдачи просмотрен в браузере при 1440 px.
- Built SHA-256: 0126af0191d1159c7076aaff1bd93fdf4fa17d88fb643662ee40a3e8f7157c03

## Audit handoff

- Передан на независимый аудит текущей версии страницы.
