import React, { useState } from 'react';

const asset = name => `/assets/lesson/${name}.svg`;
const moduleLabels = [1, 2, 3, 4].map(number => `Модуль ${number}. Практика клинической психологии`);
const topics = [
  'Тема 1. Семейные сценарии и созависимость',
  'Тема 2. Семейные сценарии',
  'Тема 3. Семейные сценарии',
  'Тема 4. Семейные сценарии',
  'Итоговое тестирование',
];

function CourseMenuItem({ children, level = 'first', icon, chevron, expanded, onClick, selected = false }) {
  return <button className={`lesson-course-item lesson-course-item--${level}`} type="button" title={typeof children === 'string' ? children : undefined} data-selected={selected} aria-expanded={expanded} onClick={onClick}>
    {icon && <img className="lesson-course-item__icon" src={asset(icon)} width="16" height="16" alt="" />}
    <span className="lesson-course-item__label">{children}</span>
    {chevron && <img className="lesson-course-item__chevron" src={asset(chevron)} width="16" height="16" alt="" />}
  </button>;
}

export function CourseMenu({ collapsed, onCollapse }) {
  const [moduleOpen, setModuleOpen] = useState(true);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  return <aside className="lesson-menu" data-menu-state={collapsed ? 'hidden' : 'type4'} aria-label="Учебный план">
    <div className="lesson-menu__brand">
      <img className="lesson-menu__logo" src={collapsed ? '/assets/cab50d245f06b7f3.svg' : '/assets/4dd404db214c01d6.svg'} alt="Национальный исследовательский институт дополнительного образования и профессионального обучения" />
      <button className="lesson-menu__collapse" type="button" onClick={onCollapse} aria-label={collapsed ? 'Развернуть боковое меню' : 'Свернуть боковое меню'} aria-expanded={!collapsed}><img src={asset('window-menu-20')} width="20" height="20" alt="" /></button>
    </div>
    {!collapsed && <>
      <div className="lesson-menu__course">Психоаналитический подход в клинической практике</div>
      <div className="lesson-menu__label">Учебный план:</div>
      <nav className="lesson-menu__nav" aria-label="Модули курса">
        <CourseMenuItem icon="progress-16" chevron={moduleOpen ? 'chevron-up-16' : 'chevron-down-primary-16'} expanded={moduleOpen} selected={selectedModule === 1} onClick={() => { setSelectedModule(1); setModuleOpen(value => !value); }}>{moduleLabels[0]}</CourseMenuItem>
        {moduleOpen && <div className="lesson-menu__topics">{topics.map(topic => <CourseMenuItem key={topic} level="secondary" icon="progress-topic-16" selected={selectedTopic === topic} onClick={() => { setSelectedTopic(topic); setSelectedModule(null); }}>{topic}</CourseMenuItem>)}</div>}
        {moduleLabels.slice(1).map((label, index) => <CourseMenuItem key={label} icon="progress-16" chevron="chevron-down-16" selected={selectedModule === index + 2} onClick={() => { setSelectedModule(index + 2); setModuleOpen(false); }}>{label}</CourseMenuItem>)}
      </nav>
    </>}
  </aside>;
}

function BreadcrumbItem({ children, href, current = false }) {
  const content = href ? <a href={href}>{children}</a> : <span aria-current={current ? 'page' : undefined}>{children}</span>;
  return <li className="lesson-breadcrumbs__item">{content}{!current && <img src={asset('chevron-breadcrumb-16')} width="16" height="16" alt="" />}</li>;
}

export function Breadcrumbs() {
  return <nav className="lesson-breadcrumbs" aria-label="Навигация"><ol>
    <BreadcrumbItem href="/features/main/learning-entry.html">Моё обучение</BreadcrumbItem>
    <BreadcrumbItem>Прохожу сейчас</BreadcrumbItem>
    <BreadcrumbItem>Психоаналитический подход в клинической практике</BreadcrumbItem>
    <BreadcrumbItem>Модуль 1</BreadcrumbItem>
    <BreadcrumbItem current>Тема 1</BreadcrumbItem>
  </ol></nav>;
}

function CourseStep({ label, state, line }) {
  return <li className="lesson-steps__item" data-state={state}><span className="lesson-steps__marker"><span className="lesson-steps__marker-fill">{state === 'done' ? <span className="lesson-steps__done-icon" aria-hidden="true" /> : <img src={asset(state === 'active' ? 'bolt-12' : 'lock-12')} width="12" height="12" alt="" />}</span></span><span className="lesson-steps__text">{label}</span>{line && <span className="lesson-steps__line" aria-hidden="true" />}</li>;
}

export function CourseSteps({ current = 'Лекция' }) {
  const labels = ['Лекция', 'Задание 1', 'Задание 2', 'Практика', 'Тестирование', 'Оценка'];
  const activeIndex = labels.indexOf(current);
  return <ol className="lesson-steps" aria-label="Этапы темы">{labels.map((label, index) => <CourseStep key={label} label={label} state={index < activeIndex ? 'done' : index === activeIndex ? 'active' : 'disabled'} line={index < labels.length - 1} />)}</ol>;
}

export function LessonIconButton({ icon, label, disabled = false, pressed, onClick }) {
  return <button className="lesson-icon-button" type="button" aria-label={label} aria-pressed={pressed} disabled={disabled} onClick={onClick}><span className={`lesson-icon-button__icon lesson-icon-button__icon--${icon}`} aria-hidden="true" /></button>;
}

export function LessonFeedback() {
  const [rating, setRating] = useState(null);
  return <div className="lesson-rating"><span>Как вам урок?</span><div className="lesson-rating__actions"><LessonIconButton icon="like" label="Урок понравился" pressed={rating === 'up'} onClick={() => setRating('up')} /><LessonIconButton icon="dislike" label="Урок не понравился" pressed={rating === 'down'} onClick={() => setRating('down')} /></div></div>;
}
