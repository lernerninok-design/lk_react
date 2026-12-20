# Frontend build — фильтр материалов и диалоги теста

Page: features/main/course-passport-continue.html
Built SHA-256: 761acf581eb40ab18677168ab84ad0df4273d3578d317a480316344d379b7970

- React, обычный выпуск в `lernerninok-design/lk_react:main`. Паспорт и диалоги проверены в обоих учебных сценариях. HTML-слепок совпадает с точкой входа.
- Исходники: PassportMaterials, TestDialogs, LessonCompleted, TestQuestions, TestResult, testAttempts и три связанных CSS-файла. Хеши исходников зафиксированы в [аудите](frontend-audit.md).
- `npm run build` и `git diff --check` прошли на финальных файлах.
- В браузере проверены фильтр, раскрытие и сброс с возвратом фокуса. Фокус диалога замкнут клавишами Tab/Shift+Tab, Escape восстанавливает фокус, ответ сохраняется. Повтор и отмена уменьшили остаток с 3 до 0. Возвращение назад показало свежий остаток. Прямой адрес вопросов при нуле вернул к уроку.
