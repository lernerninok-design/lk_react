import React, { useState } from 'react';
import '../styles/passport-materials.css';
import { courseModules } from '../data/courseCurriculum';
import FilterSelect from './FilterSelect';

const typeOptions = [
  { value: 'webinar', label: 'Вебинары' },
  { value: 'lecture', label: 'Лекции' },
  { value: 'checklist', label: 'Чек-листы' },
  { value: 'presentation', label: 'Презентации' },
];
const statusOptions = [
  { value: 'done', label: 'Завершено' },
  { value: 'half', label: 'В процессе' },
  { value: 'none', label: 'Не начато' },
];

const topicStatus = (continuing, moduleNumber, topicNumber) => continuing && moduleNumber === 1 ? 'done' : continuing && moduleNumber === 2 && topicNumber <= 3 ? 'done' : continuing && moduleNumber === 2 && topicNumber === 4 ? 'half' : 'none';

function MaterialIcon({ type }) {
  // Figma DS: material chip (87780:1985), colour bg variants.
  return <img src={`/assets/course-passport/material-${type}.svg`} width="16" height="16" alt="" />;
}

function ProgressIcon({ state }) {
  const asset = state === 'done' ? 'progress-complete-16.svg' : state === 'half' ? 'progress-half-16.svg' : 'progress-16.svg';
  return <img className="passport-materials__progress-icon" src={`/assets/lesson/${asset}`} width="20" height="20" alt={state === 'done' ? 'Завершено' : state === 'half' ? 'В процессе' : 'Не начато'} />;
}

function MaterialRow({ item, lessonHref, available, topicNumber }) {
  const prefix = `${item.label}: `;
  const title = topicNumber && item.title.startsWith(prefix)
    ? item.title.slice(prefix.length).replace(/^./u, letter => letter.toLocaleUpperCase('ru'))
    : item.title;
  return <li className="passport-materials__row">
    <span className="passport-materials__row-main">
      {topicNumber && <span className="passport-materials__row-topic">Тема {topicNumber}</span>}
      <span className={`passport-materials__chip passport-materials__chip--${item.type}`}><MaterialIcon type={item.type} />{item.label}</span>
      <span className="passport-materials__row-title" title={title}>{title}</span>
    </span>
    {available
      ? <a className="course-card__passport passport-materials__action" href={lessonHref}>{item.action}<span className="passport-materials__link-icon" aria-hidden="true" /></a>
      : <button className="course-card__passport passport-materials__action" type="button" disabled>{item.action}<span className="passport-materials__link-icon" aria-hidden="true" /></button>}
    <ProgressIcon state={item.status} />
  </li>;
}

export default function PassportMaterials({ lessonHref, continuing }) {
  const [openModules, setOpenModules] = useState(() => new Set([continuing ? 2 : 1]));
  const [openTopics, setOpenTopics] = useState(() => new Set([continuing ? '2-4' : '1-1']));
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [closedFilteredModules, setClosedFilteredModules] = useState(() => new Set());
  const toggle = (setter, number) => setter(current => { const next = new Set(current); if (next.has(number)) next.delete(number); else next.add(number); return next; });
  const modules = courseModules.map(module => ({
    ...module,
    topics: module.topics.map(topic => ({
      ...topic,
      status: topicStatus(continuing, module.number, topic.number),
      available: continuing ? module.number === 2 && topic.number === 4 : module.number === 1 && topic.number === 1,
      materials: topic.materials.filter(item => !typeFilter || item.type === typeFilter),
    })),
  }));
  const matchingModules = typeFilter
    ? modules.filter(module => module.topics.some(topic => topic.materials.length && (!statusFilter || topic.status === statusFilter)))
    : modules;
  const renderMaterial = (item, topic, compact = false) => <MaterialRow
    key={item.key} item={{ ...item, action: 'Смотреть', status: topic.status }}
    topicNumber={compact ? topic.number : undefined} lessonHref={lessonHref} available={topic.available}
  />;

  return <div className="passport-materials" aria-label="Материалы курса">
    <div className="passport-materials__filters">
      <FilterSelect label="Тип материала" placeholder="Все материалы" options={typeOptions} value={typeFilter} onChange={value => {
        setTypeFilter(value);
        setClosedFilteredModules(new Set());
      }} />
      <FilterSelect label="Статус материала" placeholder="Все статусы" options={statusOptions} value={statusFilter} onChange={value => {
        setStatusFilter(value);
        setClosedFilteredModules(new Set());
      }} />
    </div>
    {!matchingModules.length && <p className="passport-materials__empty" role="status">Материалы по выбранным фильтрам не найдены</p>}
    <div className="passport-materials__modules">{matchingModules.map(module => {
      const number = module.number;
      const completed = continuing ? number === 1 ? 5 : number === 2 ? 3 : 0 : 0;
      const open = typeFilter ? !closedFilteredModules.has(number) : openModules.has(number);
      return <article className="passport-materials__module" key={number} data-open={open}>
        <button className="passport-materials__module-toggle" type="button" aria-expanded={open} aria-controls={`passport-materials-module-${number}`} onClick={() => toggle(typeFilter ? setClosedFilteredModules : setOpenModules, number)}>
          <span>{module.title}</span>
          <span className="passport-materials__module-progress"><span>{completed} из {module.topics.length}</span><span className="passport-materials__track" aria-hidden="true"><span style={{ width: `${completed / module.topics.length * 100}%` }} /></span><img src={`/assets/lesson/chevron-${open ? 'up' : 'down-primary'}-16.svg`} width="20" height="20" alt="" /></span>
        </button>
        {open && <div className="passport-materials__module-body" id={`passport-materials-module-${number}`}>
          {typeFilter ? <ul className="passport-materials__filtered-list">
            {module.topics.filter(topic => !statusFilter || topic.status === statusFilter)
              .flatMap(topic => topic.materials.map(item => renderMaterial(item, topic, true)))}
          </ul> : module.topics.map(topic => {
            const topicNumber = topic.number;
            const topicKey = `${number}-${topicNumber}`;
            const topicOpen = openTopics.has(topicKey);
            return <div className="passport-materials__topic" key={topic.title}>
              <button className="passport-materials__topic-toggle" type="button" aria-expanded={topicOpen} aria-controls={`passport-materials-topic-${topicKey}`} onClick={() => toggle(setOpenTopics, topicKey)}>
                <img src={`/assets/lesson/chevron-${topicOpen ? 'up' : 'down-primary'}-16.svg`} width="20" height="20" alt="" />
                <span>{topic.title}</span><ProgressIcon state={topic.status} />
              </button>
              {topicOpen && <div id={`passport-materials-topic-${topicKey}`} className="passport-materials__topic-body">
                {!statusFilter || topic.status === statusFilter
                  ? <ul>{topic.materials.map(item => renderMaterial(item, topic))}</ul>
                  : <p>Материалы по выбранным фильтрам не найдены</p>}
              </div>}
            </div>;
          })}
        </div>}
      </article>;
    })}</div>
  </div>;
}
