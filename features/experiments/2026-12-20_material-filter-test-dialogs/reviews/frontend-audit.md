# Фронтенд-аудит материалов и тестирования

Auditor: frontend-auditing
Audit: PASS
Reviewed SHA-256: 761acf581eb40ab18677168ab84ad0df4273d3578d317a480316344d379b7970

## Scope and evidence

- Точка входа `features/main/course-passport-continue.html` совпадает со снимком `prototype/index.html`. Проверены React-исходники паспорта и трёх страниц тестирования для обоих сценариев. Ниже приведены хеши исходников и используемых базовых компонентов.
- Материалы используют общую строку `MaterialRow` для выбранного типа и исходных аккордеонов. Сочетание фильтров применяет статус темы, а отдельные наборы раскрытых модулей сохраняют состояние исходного списка при сбросе типа. Клавиатурные элементы используют нативные кнопки и select, с восстановлением фокуса после замены контролов. Источники: `src/components/PassportMaterials.jsx`, `src/components/FilterSelect.jsx`, `src/styles/passport-materials.css`.
- Отмена, старт и повтор используют одну оболочку `TestDialog` с общими Button и Backdrop. Диалог связывает заголовок и предупреждение, блокирует фон через `inert`, циклически обрабатывает Tab, закрывается по Escape и возвращает фокус инициатору. Продолжение не размонтирует вопросы. Источники: `src/components/TestDialogs.jsx`, `src/pages/TestQuestions.jsx`.
- При восстановлении из BFCache результат закрывает устаревший диалог и обновляет счётчик, урок закрывает диалог запуска. Старт повтора читает свежий остаток. Вопросы при исчерпанном остатке возвращают к уроку, а завершение читает свежий остаток и списывает попытку один раз. Источники: `src/pages/TestResult.jsx`, `src/pages/LessonCompleted.jsx`, `src/pages/TestQuestions.jsx`, `src/data/testAttempts.js`.
- Отдельная проверка функции счётчика в Node подтвердила fallback при SSR и прямом входе, нулевой остаток, раздельные ключи сценариев и обработку недопустимого значения.
- Использованы снимки [списка](materials.jpg), [отмены](cancel.jpg) и [повтора](retry.jpg). В [финальном локальном прогоне](frontend-build.md) основной агент независимо подтвердил блокировку фона, цикл Tab и Shift+Tab, Escape и возврат фокуса, сохранение ответа, обновление остатка после навигации назад, последовательность 3 → 2 → 1 → 0, перенаправление при нуле, фильтр и сброс.

```text
d79315ab145e1887db110034ea24059c11cbb870c03a1b9459940ca3f3e89185  src/components/PassportMaterials.jsx
aee21616f4cacbfc668ee5a9660bc3b476793f247ad865d82f1e8d03d465789e  src/components/FilterSelect.jsx
9975170ebcc38418e146d0b88465db72fd8f29549a8eb7d5e19e36e0bc8b4a7c  src/components/TestDialogs.jsx
b08409991121daca819069c5fe1eb4a3a0433ac439c6f791c5355afdfa71ecdd  src/components/DesignSystem.jsx
5fa394658c6688fb7150873bc77e8c62f0f007c251b2d049fb6c1eb7f752265d  src/pages/CoursePassport.jsx
d305377de053375f214cfd783c7be4b8c5c749e9d713ae156e173b67eb40e21d  src/pages/LessonCompleted.jsx
27b5d7526cff9e0a28a71aa0885fae8eb0fc0edda86e8edc292b642bdd18c945  src/pages/TestQuestions.jsx
2ae1f2dc9f6b6c333152bd0f5dc89ab4286009edc387bbf4eb82aaa6a189ae2d  src/pages/TestResult.jsx
f325ffaadeb5e038cded7f491a60f71bd4939afe0c9662ac58b635744eeed252  src/data/courseCurriculum.js
b853e5e9cd4bd81106e5390818117a3533cc03a401c625c69966f76309111453  src/data/testAttempts.js
73a7d5f78cc7b2d5ce71b26ee49b1c8b5687d1bbc0cf14483adf40962539e148  src/styles/filter-control.css
48a5164ba076f508088283deb67003fbbcdbe4e8c2226458e2a3a12251e1903e  src/styles/lesson-completed.css
4b74e6e9e8291ec1043690b4107142e360231e967cea39399241bb54b544c623  src/styles/passport-materials.css
f1f49e4a1cd473bc712d7a1209a5cf76e77d00e2550d164d9c84a96b88e25c79  src/styles/test-questions.css
bb2947f20c510a32340cdd3e84a33499c8efe7b9e5c1cfd00c5ad03521e496d0  src/styles/test-result.css
c3f32ca63821c9ba7ef7cc00d657b8b8443f7d2f20328c2d539743c72b356f0d  design-system/components/button.css
b26700442b6a559df37938b0a4eba3b95313151e9051ca493caf8aa9687fbb73  design-system/components/backdrop.css
1a76a191dc72c0aaad483695875f52a652feedf44dca7b62afa5e61655f4b9ee  design-system/tokens.css
```

## Major findings

None

## Minor notes

- Счётчик демонстрационного теста действует в пределах сессии вкладки и раздельно для двух сценариев. Прямой вход на результат в новой сессии использует демонстрационное значение 2.
- В исходном демо заявлено 15 вопросов при шести отрисованных и статической пагинации. Изменение сохраняет исходный текст диалога по брифу, кроме числа попыток.
- Мобильный вид сверялся по правилам CSS. Отдельный мобильный браузерный прогон аудитором не проводился.

## Recommendation

Новых блокирующих архитектурных замечаний в проверенной версии нет. Локальный браузерный прогон подтвердил исправленные сценарии.
