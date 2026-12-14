# States

- Closed/open: bell toggles, X/outside pointer/Escape close.
- Hover: row background from live Figma; focus ring on buttons.
- Important filter: shows the scenario notification.
- Read all: changes sample rows to read state during current open session.
- Overflow: 65 демонстрационных строк прокручиваются колесом и видимым ползунком; щелчок по дорожке и перетаскивание двигают список.
- Layer: попап вынесен в `document.body`, fixed, z-index 2147483647; обводка 1 px `#c1c8d4`.
- Counts and rows are static mockup content, not a notification service.

- Answer review: timer fixed at 00:00:00 with original 16 px numeral size and muted review colors; answer controls disabled; failed stepper reused; retry leads to the existing test page.
- Second review page is not supplied; pagination remains as in the existing prototype.

- Retry dialog: исходный портал и Black Drop; число попыток — 2.
- Retry test: обычные активные варианты и работающий 30-минутный таймер.
- Pending result: пять завершённых шагов, синяя «Оценка», жёлтые статус и карточка, прочерк вместо балла, 1 попытка внизу. Действия «Смотреть ответы», «Задать вопрос» и «Отправить на проверку» представлены в макете без серверного процесса.

- Кнопки «Далее» и «Повторить попытку (2)» в разборе ошибок открывают исходный диалог перед повторным тестом.

- Диалог отправки: портал поверх страницы, Black Drop, закрытие по X, фону и Escape, фокус внутри диалога; переходы в паспорт курса и на главную. Действие остаётся прототипом без серверной отправки.
