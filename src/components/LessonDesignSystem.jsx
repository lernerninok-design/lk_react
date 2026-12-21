import React, { useState } from 'react';
import '../../design-system/components/breadcrumb.css';
import breadcrumbChevron from '../../design-system/assets/breadcrumb/chevron-right-12.svg';
import { courseModules, courseTitle, passportHref, topicHref as courseTopicHref, topicProgress } from '../data/courseCurriculum';

const asset = name => `/assets/lesson/${name}.svg`;

function CourseMenuItem({ children, level = 'first', icon, chevron, expanded, onClick, selected = false, href, disabled = false }) {
  const Element = href ? 'a' : 'button';
  return <Element className={`lesson-course-item lesson-course-item--${level}`} {...(href ? { href } : { type: 'button', disabled })} title={typeof children === 'string' ? children : undefined} data-selected={selected} aria-expanded={expanded} onClick={onClick}>
    {icon && <img className="lesson-course-item__icon" src={asset(icon)} width="16" height="16" alt="" />}
    <span className="lesson-course-item__label">{children}</span>
    {chevron && <img className="lesson-course-item__chevron" src={asset(chevron)} width="16" height="16" alt="" />}
  </Element>;
}

export function CourseMenu({ collapsed, onCollapse, initialModuleOpen = true, initialTopicSelected = true, activeModule = 1, activeTopic = 1, selectedModule = activeModule, selectedTopic = activeTopic, homeHref = '/features/main/learning-entry.html' }) {
  const [openModule, setOpenModule] = useState(initialModuleOpen ? selectedModule : null);
  const continuing = homeHref.includes('learning-continue');
  return <aside className="lesson-menu" data-menu-state={collapsed ? 'hidden' : 'type4'} aria-label="Учебный план">
    <div className="lesson-menu__brand">
      <a className="lesson-menu__logo-link" href={homeHref} aria-label="Моё обучение"><img className="lesson-menu__logo" src={collapsed ? '/assets/cab50d245f06b7f3.svg' : '/assets/4dd404db214c01d6.svg'} alt="" /></a>
      <button className="lesson-menu__collapse" type="button" onClick={onCollapse} aria-label={collapsed ? 'Развернуть боковое меню' : 'Свернуть боковое меню'} aria-expanded={!collapsed}><img src={asset('window-menu-20')} width="20" height="20" alt="" /></button>
    </div>
    {!collapsed && <>
      <a className="lesson-menu__course" href={passportHref(continuing)}>{courseTitle}</a>
      <div className="lesson-menu__label">Учебный план:</div>
      <nav className="lesson-menu__nav" aria-label="Модули курса">
        {courseModules.map(module => {
          const number = module.number;
          const expanded = number === openModule;
          const progressIcon = activeModule > 1
            ? number < activeModule ? 'progress-complete-16' : number === activeModule ? 'progress-half-16' : 'progress-16'
            : 'progress-16';
          return <React.Fragment key={module.title}>
            <CourseMenuItem icon={progressIcon} chevron={expanded ? 'chevron-up-16' : number === activeModule ? 'chevron-down-primary-16' : 'chevron-down-16'} expanded={expanded} onClick={() => setOpenModule(current => current === number ? null : number)}>{module.title}</CourseMenuItem>
            {expanded && <div className="lesson-menu__topics">{module.topics.map(topic => {
              const available = topicProgress(continuing, number, topic.number) !== 'none';
              const selected = initialTopicSelected && number === selectedModule && topic.number === selectedTopic;
              return <CourseMenuItem key={topic.title} level="secondary" icon="progress-topic-16" selected={selected} href={available ? courseTopicHref(continuing, number, topic.number) : undefined} disabled={!available}>{topic.title}</CourseMenuItem>;
            })}</div>}
          </React.Fragment>;
        })}
      </nav>
    </>}
  </aside>;
}

function BreadcrumbItem({ children, href, current = false }) {
  const content = href ? <a href={href}>{children}</a> : <span aria-current={current ? 'page' : undefined}>{children}</span>;
  return <li className="lesson-breadcrumbs__item">{content}{!current && <img src={breadcrumbChevron} width="12" height="12" alt="" />}</li>;
}

export function Breadcrumbs({ coursePassport = false, homeHref = '/features/main/learning-entry.html', moduleNumber = 1, topicNumber = 1, title = courseTitle, courseHref, topicHref }) {
  const passport = courseHref || passportHref(moduleNumber === 2 || homeHref.includes('continue'));
  return <nav className="lesson-breadcrumbs" aria-label="Навигация"><ol>
    <BreadcrumbItem href={homeHref}>Моё обучение</BreadcrumbItem>
    <BreadcrumbItem href={`${homeHref}?tab=current`}>Прохожу сейчас</BreadcrumbItem>
    {coursePassport ? <BreadcrumbItem current>{title}</BreadcrumbItem> : <>
      <BreadcrumbItem href={passport}>{title}</BreadcrumbItem>
      <BreadcrumbItem href={topicHref || `${passport}?tab=plan#passport-module-${moduleNumber}`}>Модуль {moduleNumber}</BreadcrumbItem>
      <BreadcrumbItem current>Тема {topicNumber}</BreadcrumbItem>
    </>}
  </ol></nav>;
}

function CourseStep({ label, state, line }) {
  return <li className="lesson-steps__item" data-state={state}><span className="lesson-steps__marker"><span className="lesson-steps__marker-fill">{state === 'done' ? <span className="lesson-steps__done-icon" aria-hidden="true" /> : <img src={asset(state === 'disabled' ? 'lock-12' : 'bolt-12')} width="12" height="12" alt="" />}</span></span><span className="lesson-steps__text">{label}</span>{line && <span className="lesson-steps__line" aria-hidden="true" />}</li>;
}

export function CourseSteps({ current = 'Лекция', failed = false }) {
  const labels = ['Лекция', 'Задание 1', 'Задание 2', 'Практика', 'Тестирование', 'Оценка'];
  const activeIndex = labels.indexOf(current);
  return <ol className="lesson-steps" aria-label="Этапы темы">{labels.map((label, index) => <CourseStep key={label} label={label} state={index < activeIndex ? 'done' : index === activeIndex ? (failed ? 'failed' : 'active') : 'disabled'} line={index < labels.length - 1} />)}</ol>;
}

export function LessonIconButton({ icon, label, disabled = false, pressed, onClick }) {
  return <button className="lesson-icon-button" type="button" aria-label={label} aria-pressed={pressed} disabled={disabled} onClick={onClick}><span className={`lesson-icon-button__icon lesson-icon-button__icon--${icon}`} aria-hidden="true" /></button>;
}

export function LessonFeedback() {
  const [rating, setRating] = useState(null);
  return <div className="lesson-rating"><span>Как вам урок?</span><div className="lesson-rating__actions"><LessonIconButton icon="like" label="Урок понравился" pressed={rating === 'up'} onClick={() => setRating('up')} /><LessonIconButton icon="dislike" label="Урок не понравился" pressed={rating === 'down'} onClick={() => setRating('down')} /></div></div>;
}
