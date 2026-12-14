# Frontend build — материалы нового пользователя

## Source

- Визуальный сценарий материалов продолжающего обучение, адаптированный к нулевому прогрессу.
- Product HTML: features/main/course-passport.html; JSX: src/components/PassportMaterials.jsx.

## Component hierarchy

- CoursePassport → Curriculum → PassportMaterials → модуль → тема → MaterialRow.

## Design-system mapping

- Локальный tab-item и SVG из дизайн-системы. Структура материала локальная по референсу.

## Icon mapping

- Все используемые варианты иконок перечислены в icon-map.json.
- Icon verification: PASS

## Layout decisions

- Вкладка материалов доступна новому пользователю. Во всех модулях одинаковые данные; переходы после первого модуля отключены.

## Verification

- Сборка Vite и проверка поведения в браузере.
- Built SHA-256: 5869e2c6bdd8dcb0cdced80b56eb6366ec64ef04164dd80d391982ee67a2b0dc

## Audit handoff

- Отдельный аудит не запрошен. Материалы демонстрационные.
