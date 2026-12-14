import React, { useState } from 'react';
import '../styles/passport-materials.css';

const moduleProgress = [15, 13, 0, 0, 0];
const topics = [
  { title: 'Тема 1. Интерпретация травмы', status: 'done' },
  { title: 'Тема 2. Исследование развития репрезентации эмоций у детей раннего возраста методом хабитуации', status: 'done' },
  { title: 'Тема 3. Интерпретация травмы у детей', status: 'half' },
];
const materials = [
  { type: 'webinar', label: 'Вебинар', title: 'Детская травма: клинический разбор', action: 'Смотреть', status: 'done' },
  { type: 'lecture', label: 'Лекция', title: 'Интерпретация травмы', action: 'Смотреть', status: 'done' },
  { type: 'checklist', label: 'Чек-лист', title: 'Признаки пережитой травмы у детей', action: 'Продолжить', status: 'half' },
  { type: 'presentation', label: 'Презентация', title: 'Проявления детской травмы в отношениях', action: 'Смотреть', status: 'none' },
];

function MaterialIcon({ type }) {
  // Figma DS: material chip (87780:1985), colour bg variants.
  return <img src={`/assets/course-passport/material-${type}.svg`} width="16" height="16" alt="" />;
}

function ProgressIcon({ state }) {
  const asset = state === 'done' ? 'progress-complete-16.svg' : state === 'half' ? 'progress-half-16.svg' : 'progress-16.svg';
  return <img className="passport-materials__progress-icon" src={`/assets/lesson/${asset}`} width="20" height="20" alt={state === 'done' ? 'Завершено' : state === 'half' ? 'В процессе' : 'Не начато'} />;
}

function MaterialRow({ item, lessonHref, available }) {
  return <li className="passport-materials__row">
    <span className="passport-materials__row-main"><span className={`passport-materials__chip passport-materials__chip--${item.type}`}><MaterialIcon type={item.type} />{item.label}</span><span className="passport-materials__row-title">{item.title}</span></span>
    {available
      ? <a className="course-card__passport passport-materials__action" href={lessonHref}>{item.action}<span className="passport-materials__link-icon" aria-hidden="true" /></a>
      : <button className="course-card__passport passport-materials__action" type="button" disabled>{item.action}<span className="passport-materials__link-icon" aria-hidden="true" /></button>}
    <ProgressIcon state={item.status} />
  </li>;
}

export default function PassportMaterials({ lessonHref, continuing }) {
  const [openModules, setOpenModules] = useState(() => new Set([continuing ? 2 : 1]));
  const [openTopics, setOpenTopics] = useState(() => new Set([continuing ? '2-3' : '1-1']));
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const visibleMaterials = continuing ? materials : materials.map(item => ({ ...item, action: 'Смотреть', status: 'none' }));
  const filtered = visibleMaterials.filter(item => (typeFilter === 'all' || item.type === typeFilter) && (statusFilter === 'all' || item.status === statusFilter));
  const toggle = (setter, number) => setter(current => { const next = new Set(current); if (next.has(number)) next.delete(number); else next.add(number); return next; });

  return <div className="passport-materials" aria-label="Материалы курса">
    <div className="passport-materials__filters">
      <label><span className="sr-only">Тип материала</span><select value={typeFilter} onChange={event => setTypeFilter(event.target.value)}><option value="all">Все материалы</option><option value="webinar">Вебинар</option><option value="lecture">Лекция</option><option value="checklist">Чек-лист</option><option value="presentation">Презентация</option></select></label>
      <label><span className="sr-only">Статус материала</span><select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option value="all">Все статусы</option><option value="done">Завершено</option><option value="half">В процессе</option><option value="none">Не начато</option></select></label>
    </div>
    <div className="passport-materials__modules">{moduleProgress.map((progress, index) => {
      const number = index + 1;
      const completed = continuing ? progress : 0;
      const open = openModules.has(number);
      return <article className="passport-materials__module" key={number} data-open={open}>
        <button className="passport-materials__module-toggle" type="button" aria-expanded={open} aria-controls={`passport-materials-module-${number}`} onClick={() => toggle(setOpenModules, number)}>
          <span>Модуль {number}. Введение в психоанализ</span>
          <span className="passport-materials__module-progress"><span>{completed} из 15</span><span className="passport-materials__track" aria-hidden="true"><span style={{ width: `${completed / 15 * 100}%` }} /></span><img src={`/assets/lesson/chevron-${open ? 'up' : 'down-primary'}-16.svg`} width="20" height="20" alt="" /></span>
        </button>
        {open && <div className="passport-materials__module-body" id={`passport-materials-module-${number}`}>
          {topics.map((topic, topicIndex) => {
            const topicNumber = topicIndex + 1;
            const topicKey = `${number}-${topicNumber}`;
            const topicOpen = openTopics.has(topicKey);
            return <div className="passport-materials__topic" key={topic.title}>
              <button className="passport-materials__topic-toggle" type="button" aria-expanded={topicOpen} aria-controls={`passport-materials-topic-${topicKey}`} onClick={() => toggle(setOpenTopics, topicKey)}>
                <img src={`/assets/lesson/chevron-${topicOpen ? 'up' : 'down-primary'}-16.svg`} width="20" height="20" alt="" />
                <span>{topic.title}</span><ProgressIcon state={continuing ? topic.status : 'none'} />
              </button>
              {topicOpen && <div id={`passport-materials-topic-${topicKey}`} className="passport-materials__topic-body">
                {filtered.length ? <ul>{filtered.map(item => <MaterialRow key={item.type} item={item} lessonHref={lessonHref} available={continuing || number === 1} />)}</ul> : <p>Материалы по выбранным фильтрам не найдены</p>}
              </div>}
            </div>;
          })}
        </div>}
      </article>;
    })}</div>
  </div>;
}
