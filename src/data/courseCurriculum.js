export const courseTitle = 'Психоаналитический подход в клинической практике';

const teachers = [
  { name: 'Соколова Анна', photo: '/assets/course-passport/teacher-anna.png' },
  { name: 'Миронова Елена', photo: '/assets/course-passport/teacher-elena.png' },
];

const outlines = [
  { name: 'Основы семейного консультирования', hours: [24, 32, 28, 40, 36], topics: [
    'Семейные сценарии: введение в диагностику',
    'Семейный анамнез и история отношений',
    'Границы и роли в семье',
    'Терапевтический контакт с семьёй',
    'Формулирование клинической гипотезы',
  ] },
  { name: 'Психоаналитическая работа с семьёй', hours: [30, 35, 28, 42, 30], topics: [
    'Бессознательные процессы в семейной системе',
    'Перенос и контрперенос в консультировании',
    'Конфликт и повторяющиеся модели отношений',
    'Семейные сценарии и созависимость: диагностика, динамика, терапия',
    'План терапии и работа с сопротивлением',
  ] },
  { name: 'Клиническая диагностика и практика', hours: [32, 30, 36, 30, 32], topics: [
    'Первичная клиническая беседа',
    'Оценка эмоционального состояния',
    'Травматический опыт в семейной истории',
    'Клинический разбор случая',
    'Этические границы психолога',
  ] },
  { name: 'Терапевтические методы и супервизия', hours: [35, 30, 32, 34, 32], topics: [
    'Постановка целей терапии',
    'Работа с защитными механизмами',
    'Поддержка изменений в отношениях',
    'Супервизия сложного случая',
    'Оценка результата терапии',
  ] },
];

const materialTypes = [
  { type: 'lecture', label: 'Лекция' },
  { type: 'webinar', label: 'Вебинар' },
  { type: 'checklist', label: 'Чек-лист' },
  { type: 'presentation', label: 'Презентация' },
];

export const courseModules = outlines.map((module, moduleIndex) => ({
  number: moduleIndex + 1,
  title: `Модуль ${moduleIndex + 1}. ${module.name}`,
  hours: module.hours.reduce((sum, value) => sum + value, 0),
  topics: module.topics.map((name, topicIndex) => ({
    number: topicIndex + 1,
    title: `Тема ${topicIndex + 1}. ${name}`,
    hours: module.hours[topicIndex],
    teacher: teachers[(moduleIndex + topicIndex) % teachers.length],
    deadline: `${String(12 + topicIndex * 3).padStart(2, '0')} ${['сен', 'окт', 'ноя', 'дек'][moduleIndex]}, 18:00`,
    materials: materialTypes.map((material, materialIndex) => ({
      ...material,
      title: `${material.label}: ${name.toLowerCase()}`,
      key: `${moduleIndex + 1}-${topicIndex + 1}-${materialIndex}`,
    })),
  })),
}));

export const currentTopic = continuing => courseModules[continuing ? 1 : 0].topics[continuing ? 3 : 0];
export const passportHref = continuing => `/features/main/course-passport${continuing ? '-continue' : ''}.html`;

export function topicProgress(continuing, moduleNumber, topicNumber) {
  if (!continuing) return moduleNumber === 1 && topicNumber === 1 ? 'active' : 'none';
  if (moduleNumber === 1 || (moduleNumber === 2 && topicNumber <= 3)) return 'done';
  return moduleNumber === 2 && topicNumber === 4 ? 'active' : 'none';
}

export function topicHref(continuing, moduleNumber, topicNumber, material) {
  const base = `/features/main/lesson-completed${continuing ? '-continue' : ''}.html`;
  if (topicProgress(continuing, moduleNumber, topicNumber) !== 'done') return base;
  const params = new URLSearchParams({ module: moduleNumber, topic: topicNumber });
  if (material) params.set('material', material);
  return `${base}?${params}`;
}
