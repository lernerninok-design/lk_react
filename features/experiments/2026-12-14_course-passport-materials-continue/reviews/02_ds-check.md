# Дизайн-система

- Вкладка использует локальный компонент `tab-item` и его состояния.
- Метки и ссылки используют SVG из живой библиотеки Figma: material chip `87780:1985`, Linear camera/book/list/file/link. Сопоставление узлов и файлов — в `icon-map.json`.
- Фильтры используют шеврон Linear chevron down `87646:5862` размером 20 px.
- Статусы используют локальные SVG `progress-complete-16`, `progress-half-16` и `progress-16`; завершённые темы отображаются зелёным.
- В живой библиотеке Figma найдены material accordion, material accordion list и material accordion item. В локальном `design-system/components.json` они отсутствуют; карточки собраны по референсу страницы. Полное соответствие структуре этих компонентов не заявляется.
