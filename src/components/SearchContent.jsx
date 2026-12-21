import React from 'react';

export const searchResultHref = '/features/main/lesson-completed.html';
export function searchScenario() {
  if (typeof window === 'undefined') return 'entry';
  const { pathname, search } = window.location;
  const params = new URLSearchParams(search);
  const scenario = params.get('scenario') ?? params.get('from');
  if (scenario === 'entry' || scenario === 'continue') return scenario;
  if (pathname.includes('-continue')) return 'continue';
  if (pathname.endsWith('/learning-entry.html')) return 'entry';
  return window.sessionStorage.getItem('learnerScenario') === 'continue' ? 'continue' : 'entry';
}

export function searchResultsHref(query) {
  const q = encodeURIComponent(query.trim());
  return `/features/main/search-results.html?q=${q}&scenario=${searchScenario()}`;
}
export const materialHref = item => item.href || `/features/main/library.html?q=${encodeURIComponent(item.title)}`;

export const searchablePages = [
  { title: 'Моё обучение', excerpt: 'Главная страница нового слушателя, курсы и рекомендации', href: '/features/main/learning-entry.html' },
  { title: 'Прохожу сейчас', excerpt: 'Текущие курсы и продолжение обучения', href: '/features/main/learning-continue.html' },
  { title: 'Библиотека', excerpt: 'Учебные материалы, лекции, вебинары и презентации', href: '/features/main/library.html' },
  { title: 'Паспорт курса', excerpt: 'Программа, учебный план и материалы курса', href: '/features/main/course-passport.html' },
  { title: 'Паспорт текущего курса', excerpt: 'Программа и прогресс продолжающего обучение', href: '/features/main/course-passport-continue.html' },
  { title: 'Урок', excerpt: 'Содержание занятия и переход к тесту', href: '/features/main/lesson-completed.html' },
  { title: 'Урок текущего курса', excerpt: 'Содержание занятия продолжающего обучение', href: '/features/main/lesson-completed-continue.html' },
  { title: 'Тест', excerpt: 'Вопросы по пройденному уроку', href: '/features/main/test-questions.html' },
  { title: 'Тест текущего курса', excerpt: 'Вопросы по пройденному уроку продолжающего обучение', href: '/features/main/test-questions-continue.html' },
  { title: 'Результат теста', excerpt: 'Баллы и разбор ответов', href: '/features/main/test-result.html' },
  { title: 'Результат теста текущего курса', excerpt: 'Баллы и разбор ответов продолжающего обучение', href: '/features/main/test-result-continue.html' },
  { title: 'Мобильное приложение', excerpt: 'Установка приложения', href: '/install.html' },
];

export function findPages(query) {
  const term = query.trim().toLocaleLowerCase('ru');
  return term ? searchablePages.filter(page => `${page.title} ${page.excerpt}`.toLocaleLowerCase('ru').includes(term)) : [];
}

export const searchItems = [
  {
    title: 'Психология общения: как строится диалог',
    course: 'Основы психологического консультирования',
    excerpt: 'Психология общения помогает замечать, как вопросы, паузы и интонация меняют ход разговора. Разберём примеры из практики.',
  },
  {
    title: 'Клиническая психология: методы наблюдения',
    course: 'Клиническая психология',
    excerpt: 'На занятии сравним беседу и наблюдение, а затем обсудим, как психология помогает описывать поведение без поспешных выводов.',
  },
  {
    title: 'Семейные отношения и психология привязанности',
    course: 'Психоаналитический подход в клинической практике',
    excerpt: 'Как ранний опыт влияет на близость во взрослом возрасте? Психология привязанности предлагает несколько способов исследовать эту связь.',
  },
  {
    title: 'Эмоции и стресс: психология саморегуляции',
    course: 'Практика психологического консультирования',
    excerpt: 'Изучим признаки стресса и простые способы восстановить внимание. Отдельно рассмотрим, где психология саморегуляции полезна специалисту.',
  },
  {
    title: 'Психология развития: возрастные изменения',
    course: 'Психология развития личности',
    excerpt: 'Психология развития рассматривает изменения мышления и поведения на разных этапах жизни. В уроке есть примеры для подросткового возраста.',
  },
  {
    title: 'Практика консультирования: психология запроса',
    course: 'Основы психологического консультирования',
    excerpt: 'Клиент начинает разговор с общей жалобы. Покажем, как уточнить запрос и какую роль здесь играет психология мотивации.',
  },
  {
    title: 'Психология обучения и память',
    course: 'Когнитивные процессы',
    excerpt: 'Почему одни сведения запоминаются надолго, а другие быстро забываются? Психология обучения связывает это с вниманием и повторением.',
  },
];

export function HighlightedText({ text, query }) {
  const term = query.trim();
  if (!term) return text;
  const parts = [];
  let start = 0;
  let matchAt = text.toLocaleLowerCase('ru').indexOf(term.toLocaleLowerCase('ru'));
  while (matchAt !== -1) {
    if (matchAt > start) parts.push(text.slice(start, matchAt));
    parts.push(<mark key={matchAt}>{text.slice(matchAt, matchAt + term.length)}</mark>);
    start = matchAt + term.length;
    matchAt = text.toLocaleLowerCase('ru').indexOf(term.toLocaleLowerCase('ru'), start);
  }
  if (start < text.length) parts.push(text.slice(start));
  return parts;
}

export function SearchResultTitle({ item, query }) {
  return <span className="search-result__title"><HighlightedText text={item.title} query={query} /></span>;
}
