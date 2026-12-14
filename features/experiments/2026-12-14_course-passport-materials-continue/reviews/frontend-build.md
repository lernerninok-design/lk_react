# Frontend build — материалы паспорта курса

## Source

- Скриншоты пользователя и код блока curriculum; живая библиотека Figma ДС dVKm2v7y5mG1urRCfkYXf4.
- Product HTML: features/main/course-passport-continue.html; JSX: src/components/PassportMaterials.jsx.

## Component hierarchy

- CoursePassport → Curriculum → PassportMaterials → модуль → тема → MaterialRow.

## Design-system mapping

- Вкладки: локальный tab-item. Иконки меток и ссылки: экспорт точных вариантов из Figma ДС; статусы и шевроны: существующие локальные экспорты ДС.
- Карточки материалов собраны по референсу страницы; локального компонента material accordion в components.json пока нет.

## Icon mapping

- Все иконки в src/components/PassportMaterials.jsx перечислены в icon-map.json с узлами Figma и локальными SVG.
- Icon verification: PASS

## Layout decisions

- Сохранён текущий паспорт курса; материалы доступны только продолжающему обучение. Модуль 2 и тема 3 раскрыты по умолчанию.

## Verification

- Сборка Vite прошла; в браузере проверены вкладки, фильтр, раскрытие и вид материалов.
- Built SHA-256: 761acf581eb40ab18677168ab84ad0df4273d3578d317a480316344d379b7970

## Audit handoff

- Отдельный аудит не запрошен. Материалы и ссылки демонстрационные.
