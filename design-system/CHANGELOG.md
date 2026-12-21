# Design system CHANGELOG

## 2026-12-21 — токены кнопок, полей и фильтров
- Подключены точные семантические цвета фона, текста и рамки, отступы и радиусы. Локальный индекс связывает новые CSS-алиасы с проверенными переменными Figma. Значения текущей вёрстки сохранены.

## 2026-12-12 — пагинация теста
- Компоненты Figma `pagination` (`2412:2248`) и `pagination item` (`2412:2176`) добавлены в локальный кэш и React через общий `Pagination`. Варианты M: number/icon; состояния default/hover/select/disable.
- Шевроны 24 px перенесены в `assets/pagination/`. Для hover сохранён фон `#f0f6fe80` из компонента; экран теста больше не содержит собственную реализацию пагинации.

## 2026-12-12 — состояния кнопки и единый бэкдроп
- По странице Buttons библиотеки Figma обновлены состояния `button` для filled, outline и ghost: filled default/active `#1c5fa6`, hover/focus `#3b82f6`; M использует высоту 44 px и текст 14/18.
- Добавлен локальный компонент `backdrop` из Figma `87600:520`; по прямому уточнению пользователя его единый токен заменён на `alpha/alpha-black-50` (`#1f222680`).
- React-страницы используют общие CSS-кэш и компоненты без копий правил кнопки или отдельного цвета бэкдропа. Выгрузка состояний: `component-state-tokens-2026-12-12.json`.

## 2026-12-12 — отступы сайдбара на страницах обучения
- По прямому уточнению пользователя `ds-sidebar__group--learning` использует `gap: 4px`, а `ds-sidebar__submenu` — верхний `padding: var(--space-4)`. Локальный CSS-кэш синхронизирован с обеими React-страницами; это уточнение не заявляет новую проверку Figma.

## 2026-12-10 — синхронизация токенов и состояний двух страниц
- Source: `features/experiments/2026-12-08_auth-reference/`, `features/experiments/2026-12-09_learning-entry/`; библиотека Figma `dVKm2v7y5mG1urRCfkYXf4`, макеты `Ld4eNtuNmjCwtQdSYnXScG`.
- Выгружены 247 переменных Figma во всех режимах; добавлены `grey/grey-25`, `accent/accent-400`, `colors/background/sidebar-hover`, `colors/text/sidebar-promo-hover`. Обновлены используемые CSS-псевдонимы, особенно button S = Medium 500 / 14 / 18 и body S = Regular 400 / 14 / 19.
- Добавлен общий локальный `button` с размерами L/M/S/XS/XXS, видами filled/outline/ghost и состояниями default/hover/focus/active/disable; дополнены состояния поля и чекбокса. Встроенные копии обновлены на двух страницах и в датированных снимках без пересборки страниц.
- В индекс добавлены ссылки на оба Figma-макета и использованные экземпляры компонентов.

## 2026-12-10 — аудит компонентов двух страниц
- Source: `features/experiments/2026-12-08_auth-reference/` и `features/experiments/2026-12-09_learning-entry/`; актуальная библиотека Figma.
- В `components.json` добавлены ссылки на найденные `webinar card` и `program card`, кандидаты для локальных chips/buttons и пять элементов, которые пока существуют только внутри страниц.
- Проверены пути локальных HTML/CSS, селекторы и ссылки на токены для 14 переиспользуемых записей. Найденная Figma-ссылка не означает подтверждённого совпадения кода и визуальных состояний.

## 2026-12-09 — Montserrat из Google Fonts
- Источник Montserrat для CSS и HTML-прототипов: Google Fonts, веса 400, 500 и 600. HTML не требует локального CSS, но для Montserrat теперь нужен интернет; без него используется Arial.
- Связь с Figma сохранена: Regular 400, Medium 500, SemiBold 600. Имена и значения типографических токенов не изменены.

## 2026-12-09 — локальная карточка рекомендуемой программы
- По пользовательскому скриншоту и коду добавлены `program-card` и кнопка `program-button` размера M; для метаданных используется существующий `event-chip`.
- Три фотографии и иконки сохранены в `assets/programs/`; карточки страницы создаются из одного шаблона. Цвет кнопки привязан к локальному `--color-background-brand` из пользовательского кода.
- Добавлен вариант белого фона категории для тёмных фотографий; три экземпляра получают собственные тексты и alt-подписи.
- Статус `local-derived`: соответствие Figma пока не проверялось по ранее указанному пользователем порядку.

## 2026-12-09 — локальные компоненты секции мероприятий
- Source: `features/experiments/2026-12-09_learning-entry/`; предоставленные код, скриншот и две фотографии.
- Added tokens: `--color-background-primary`, `--color-background-secondary`, `--color-border-tertiary`, `--radius-8`.
- Added components: `event-chip`, `event-button`, `webinar-card`; одна карточка служит шаблоном для нескольких экземпляров.
- Added guidelines: меняются только данные экземпляра — заголовок, описание, изображение. Маршруты не назначены.
- Notes: локальный кэш создан по материалам пользователя; соответствие библиотечным компонентам Figma пока не проверено.

## 2026-12-09 — изображения bonus в разрешении 2×
- Source: `features/experiments/2026-12-09_learning-entry/`; пользовательские PNG 01/02/03.
- Added tokens: —.
- Added components: —; заменены три PNG в `assets/bonus/` без изменения разметки и CSS.
- Added guidelines: исходники 164 × 164 px отображаются в компоненте `bonus` размером 82 × 82 px.
- Notes: страница, датированный снимок и мобильное превью синхронизированы; Figma-компонент не изменялся.

## 2026-12-09 — локальный кэш компонента bonus
- Source: `features/experiments/2026-12-09_learning-entry/`; Figma `87780:738`.
- Added tokens: `--color-text-primary`, `--color-text-secondary` из Figma.
- Added components: `components/bonus.html`, `components/bonus.css`, запись `bonus` в `components.json`.
- Added guidelines: иконка 82 × 82 px, отступы 40 px, заголовок 16/20 SemiBold, действие 14/19 Medium; три экземпляра используют пользовательские PNG 01/02/03 и библиотечный шеврон.
- Notes: SVG шеврона экспортирован из Figma. Исходный `bonus` имеет статус `CURRENT`; изменения библиотеки не выполнялись.

## 2026-12-09 — верхний отступ сайдбара синхронизирован с Figma
- Source: `features/experiments/2026-12-09_learning-entry/`; Figma `sidebar` close/open/hidden.
- Added tokens: —; использован существующий `--space-16`.
- Added components: —; исправлен `components/sidebar.css` и описание состояний в `components.json`.
- Added guidelines: верхний край логотипа на 16 px от края панели во всех состояниях.
- Notes: Figma уже имела привязку `paddingTop` к `spacing/16`; изменения Figma не требовались.

## 2026-12-09 — уточнены геометрия сайдбара и активный второй уровень
- Source: `features/experiments/2026-12-09_learning-entry/`; Figma `87780:1082`, `87780:1071`.
- Added tokens: —.
- Added components: —; исправлены CSS и индекс `sidebar`, `sidebar-button`.
- Added guidelines: широкий сайдбар 240 px с боковыми отступами по `spacing/16`; выбранный пункт второго уровня сохраняет Medium 500 и меняет цвет текста.
- Notes: локальный кандидат и снимок синхронизированы; библиотека Figma не менялась.

## 2026-12-09 — сайдбар принят как эталон
- Source: `features/experiments/2026-12-09_learning-entry/`.
- Added tokens: —.
- Added components: —; подтверждены для повторного использования `sidebar`, `sidebar-button`, `mobile-app-promo`, `sidebar-logo`.
- Added guidelines: использовать набор вместе с токенами, SVG/PNG-ассетами и всеми состояниями из `components.json`.
- Notes: пользователь подтвердил итоговую версию после корректировок. Записи об ошибках и причинах сохранены в `skills/reference-page-building/memory/error_log.md`. Публикация библиотеки Figma и GitHub не выполнялась.

## 2026-12-09 — Размер хелпера поля и контур чекбокса
- Source: features/experiments/2026-12-08_auth-reference/
- Added tokens: —
- Added components: обновлены `auth-field` и `auth-checkbox`.
- Added guidelines: —
- Notes: Хелпер любого поля — Montserrat Regular 12 px / 17 px, иконка 12 × 12 px; в Figma обновлены оба варианта `Helper text`. При ошибке у пустого чекбокса краснеет только контур. Поле сохраняет нейтральный фон при автозаполнении.

## 2026-12-08 — Interactive auth controls and local catalog
- Source: features/experiments/2026-12-08_auth-reference/
- Added tokens: spacing 8 and 24 from indexed Figma variables.
- Added components: reusable interactive styles in `components/auth.css`; updated auth field, button, checkbox and link examples; `assets/logo.svg`; `stylebook.html` catalog.
- Added guidelines: —
- Notes: The prototype embeds the same token and component CSS plus the supplied SVG to remain a single file. Default appearance retains the approved reference geometry.

## 2026-12-08 — Welcome page essentials
- Source: features/experiments/2026-12-08_welcome-ds-rebuild/
- Added tokens: brand 700, accent 500, grey 100, white, spacing 4/16/40, radius 12/16, Montserrat family/sizes/weights, and scoped auth colors.
- Added components: auth-field, auth-button, auth-checkbox, auth-link.
- Added guidelines: —
- Notes: Figma component export contained names and IDs but no implementation. Screenshot-only colors are marked separately from Figma primitives.

Every addition/change to `tokens.css`, `components/`, or `guidelines.md`
is recorded here.

Entry format:

```
## YYYY-MM-DD — <short summary>
- Source: features/<feature-folder>/
- Added tokens: <list or —>
- Added components: <list or —>
- Added guidelines: <list or —>
- Notes: <optional context>
```

New entries go on top.

---

_(empty — entries are added as work progresses)_

- 2026-12-08: Добавлено состояние `text field / state=error` из экспорта Figma: красная рамка, фон и текст ошибки; красный чекбокс согласия; шрифт Medium для ссылки восстановления. Каталог `stylebook.html` дополнен примерами.

- 2026-12-08: Для заполненного поля добавлена кнопка очистки; у пароля она размещена слева от переключателя видимости. Убрана синяя подсветка поля при фокусе, уточнено сообщение согласия.

- 2026-12-08: Поле `text field` сверено с Figma (default 2442:10946, error 87602:4230): единый фон #FCFCFC, красный контур и иконка хелпера в error. В каталоге состояния объединены в один компонент. У чекбокса убран текст ошибки.

- 2026-12-08: По запросу пользователя удалён `stylebook.html`. Добавлен `components.json` как индекс токенов, исходников и состояний для агента; визуальная дизайн-система остаётся в Figma. Относится к `features/experiments/2026-12-08_auth-reference/`.

## 2026-12-09 — sidebar for learning entry
- Figma node `36428:1588`: cached `sidebar button`, `mobile app promo`, logo, and their exact SVG/PNG assets in `assets/sidebar/`.
- Added sidebar colors from Figma context and a scoped HTML/CSS source. The learning disclosure is interactive; destination routes are still unspecified.
- Source feature: `features/experiments/2026-12-09_learning-entry/`.
- Correction: indexed the complete `sidebar` component (`36428:1588`) separately from `sidebar button`, with its assets and expanded/collapsed states.

## 2026-12-09 — состояния сайдбара и hover
- Сопоставлены варианты библиотечного `sidebar`: `close`, `open`, `hidden` (`87780:1081`) и `sidebar button`: first/secondary menu × default/active/hover (`87780:1060`).
- В Figma добавлены два hover-варианта кнопки (`87805:3327`, `87805:3332`) с токеном `colors/background/sidebar-hover` = `#f8f9fc` и примитивом `grey/grey-25`.
- `mobile app promo` переведён в набор default/hover (`87806:3331`); hover-текст привязан к `colors/text/sidebar-promo-hover` = `#60a5fa` и примитиву `accent/accent-400`.
- Локально добавлены интерактивные кнопки, узкое состояние, трёхпунктное серое подменю и свободный выход изображения телефона за границы плашки. `components.json` и `tokens.css` синхронизированы.

## 2026-12-09 — цвет активных иконок и подменю
- Для всех пунктов сайдбара выбранный вариант теперь использует иконку `#1f2226` и Montserrat SemiBold 600; невыбранный — иконку `#737e90` и Medium 500. Созданы локальные SVG с этими цветами без изменения геометрии иконок.
- Второй уровень приведён к библиотечному `sidebar/state=open`: белый фон без серой плашки, текст `#737e90`, отступ текста 36 px внутри панели; активный первый уровень остаётся выделенным по приложенному референсу.
- Удалён ошибочный локальный токен фона подменю. Библиотечные Figma-варианты уже содержали нужные цвета и типографику; новые Figma-правки для этой коррекции не требовались.

## 2026-12-09 — типографические токены и открытый шеврон
- Вес пунктов меню привязан к локальным семантическим токенам `--typography-body-s-medium-weight` и `--typography-button-s-weight`, соответствующим Figma `typography/body/S medium/Weight` и `typography/button/S/Weight`.
- В Figma `sidebar/state=open` (`87780:1102`) вложенный шеврон заменён на библиотечный `Linear chevron up/Size=16` (`87652:14`). Верхний отступ подменю привязан к `spacing/12` вместо `spacing/4`; локальный код и `components.json` синхронизированы.
## 2026-12-13 — вкладки и трассировка React
- Добавлен локальный `tab item` по вариантам Figma `2406:313` и сборке `87881:5529`; страницы паспорта используют его статические состояния без изменения демосценария.
- Шесть React-адаптеров зарегистрированы в `react-adapters.json` и локальном индексе с явными границами покомпонентной сверки.
- Пять ранее неразрешённых ссылок на sidebar, mobile app promo и бонусный шеврон подтверждены в живой Figma и перенесены в список точечно проверенных ссылок.
