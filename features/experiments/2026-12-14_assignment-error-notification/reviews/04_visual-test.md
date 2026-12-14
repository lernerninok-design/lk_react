# Browser check

- Local HTTP: `http://127.0.0.1:5174/features/main/learning-continue.html`, viewport 1440 × 750.
- Observed active bell, drawer, six rows, scenario CTA, hover background, close, Important filter and Read all.
- Reference screenshot: `../references/notifications-open.png`.
- Background content differs from the screenshot because the existing React learner page was reused as requested.
- Correction: 1 px `#dce2ec` popup outline and right-side track with 6 px thumb verified in browser at 1440 × 750.

- Correction verified: pop-up border 1 px `#c1c8d4`, fixed top layer. List scrollHeight 4541 px vs viewport 500 px; wheel scrolling, track click and thumb drag checked in browser.
- Notification CTA navigated to `test-result-failed.html`; observed 10/40, failed status, red step, red medal sized 215 × 234 px.

- Browser: clicked «Смотреть ответы» on the failed result page; navigated to `test-answers-failed.html`. Observed first two selected errors, green correct options, explanatory text, timer at 00:00:00 and original remaining questions.

- Browser: из страницы разбора нажато «Повторить попытку (2)»; видны затемнение и исходный диалог с 2 попытками. «Начать тестирование» привело на `test-questions-retry.html` с активными вопросами и таймером 29:55. «Далее» привело на `test-result-pending.html`.
- Pending screenshot at 1440 × 860: сохранены исходные шапка, боковое меню и хлебные крошки; пять зелёных шагов, синяя «Оценка», жёлтый статус, карточка и медаль 215 × 234 px, прочерк из 40, две строки и кнопки 1 попытки и отправки. Ссылки строк приведены к синему цвету референса.

- Browser: «Далее» на странице разбора оставляет текущий URL и показывает Black Drop с диалогом на 2 попытки. «Начать тестирование» открывает `test-questions-retry.html`; следующий «Далее» открывает ожидание. В статусе виден SVG `Linear clock circle` 16 px. «Отправить на проверку» открывает диалог с синей книгой и текстом 48 часов; «Следующая тема» возвращает на `learning-continue.html`.

- Browser at 1440 × 750: красные фон и иконка колокольчика, точка и CTA на ошибочном уведомлении; CTA открыл `test-result-failed.html`. На результате видна одна строка «Задать вопрос преподавателю» и синяя нижняя кнопка «Разобрать ответы»; она открыла `test-answers-failed.html` с таймером 00:00:00.
