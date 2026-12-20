import React, { useState } from 'react';
import Topbar from '../components/Topbar';
import { Button, Tooltip } from '../components/DesignSystem';
import { Breadcrumbs, CourseMenu } from '../components/LessonDesignSystem';
import PassportMaterials from '../components/PassportMaterials';
import { courseModules, courseTitle } from '../data/courseCurriculum';
import '../styles/learning-entry.css';
import '../styles/lesson-completed.css';
import '../styles/course-passport.css';
import '../../design-system/components/tab-item.css';

const courseDescription = 'Дистанционный курс посвящён тому, как глубинные бессознательные процессы, детские травмы и внутренние конфликты влияют на формирование психических расстройств у взрослых. Мы рассмотрим, как эти факторы могут проявляться в повседневной жизни и влиять на отношения.';
const courseDescriptionExtra = ' На занятиях слушатели учатся собирать семейный анамнез, замечать повторяющиеся сценарии и формулировать проверяемые клинические гипотезы. Отдельное внимание уделено границам в семье, переносу и контрпереносу, работе с сопротивлением и этике консультирования. Практические разборы помогают связать теорию с запросами клиентов и составить план терапии.';
const facts = [
  ['начало курса', '01 апреля 2026'],
  ['длительность', '650 ак.ч'],
  ['практика', '2 раза в неделю'],
  ['документ', 'Сертификат'],
];
const progress = [
  { label: 'Решено заданий', total: 40, current: 5, tone: 'blue' },
  { label: 'Освоено лекций', total: 40, current: 5, tone: 'light-blue' },
  { label: 'Тестирование', total: 100, current: 30, tone: 'yellow' },
];
const curriculumTabs = ['Учебный план', 'Материалы', 'Задания', 'Оценки', 'Сертификат'];
function CourseInformation({ lessonHref, continuing }) {
  const [expanded, setExpanded] = useState(false);
  return <section className="passport-card passport-information" data-expanded={expanded} aria-labelledby="passport-title">
    <div className="passport-overview">
      <div className="passport-tags"><span>онлайн формат</span><span>повышение квалификации</span></div>
      <div className="passport-introduction">
        <h1 id="passport-title">{courseTitle}</h1>
        <p>{courseDescription}{courseDescriptionExtra}</p>
        <button className="passport-more" type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Скрыть информацию о программе' : 'Подробнее о программе'}</button>
      </div>
    </div>
    <div className="passport-facts">
      {facts.map(([label, value]) => <div className="passport-fact" key={label}>
        <span className="passport-fact__label">{label}</span>
        <span className="passport-fact__value">{value}{label === 'документ' && <Tooltip id="passport-document-tooltip" text="Сертификат о профессиональной переподготовке и Аттестат прохождения"><button className="passport-info-icon" type="button" aria-label="Виды документов" aria-describedby="passport-document-tooltip">i</button></Tooltip>}</span>
      </div>)}
      <div className="passport-fact passport-fact--teachers">
        <span className="passport-fact__label">преподаватели</span>
        <span className="passport-teachers" aria-label="Преподаватели: Анна Соколова и Елена Миронова"><img src="/assets/course-passport/teacher-anna.png" alt="Анна Соколова" /><img src="/assets/course-passport/teacher-elena.png" alt="Елена Миронова" /></span>
      </div>
    </div>
    <div className="passport-actions">
      <Button as="a" href={lessonHref} size="m" className="passport-start">{continuing ? 'Продолжить обучение' : 'Начать учиться'}</Button>
      <span className="passport-course-path">Модуль {continuing ? 2 : 1} <i /> Тема {continuing ? 4 : 1} <i /> Лекция</span>
    </div>
  </section>;
}

function CourseProgress({ continuing }) {
  return <section className="passport-card passport-progress" aria-label="Прогресс по курсу">
    <div className="passport-progress__heading"><span>Прогресс:</span><strong>Модуль {continuing ? 2 : 1}</strong></div>
    <div className="passport-progress__dial" role="progressbar" aria-label="Прогресс по курсу" aria-valuenow={continuing ? 25 : 0} aria-valuemin="0" aria-valuemax="100">
      <img className="passport-progress__ring" src="/assets/course-passport/circular-progress.svg" width="152" height="155" alt="" />
      {continuing && <img className="passport-progress__ring passport-progress__ring--colored" src="/assets/course-passport/circular-progress-colored.svg" width="152" height="155" alt="" />}
      <span className="passport-progress__number">{continuing ? 25 : 0}<small>из 100 %</small></span>
    </div>
    <div className="passport-progress__list">{progress.map(item => <div className="passport-progress__item" key={item.label}>
      <div><span>{item.label}</span><span>{continuing ? item.current : 0}/{item.total}</span></div><span className="passport-progress__track" aria-hidden="true">{continuing && <span className={`passport-progress__track-fill passport-progress__track-fill--${item.tone}`} style={{ width: `${item.current / item.total * 100}%` }} />}</span>
    </div>)}</div>
  </section>;
}

function TopicStatus({ state }) {
  if (!state) return null;
  return <img className="passport-topic-status" src={`/assets/course-passport/status-${state === 'done' ? 'check' : 'clock'}.svg`} width="32" height="32" alt={state === 'done' ? 'Завершено' : 'В процессе'} />;
}

function ModuleTopics({ moduleNumber, topics, continuing, lessonHref }) {
  return <div className="passport-module__body" id={`passport-module-${moduleNumber}-topics`}>
    <table className="passport-module__table">
      <colgroup><col className="passport-module__col-name" /><col className="passport-module__col-hours" /><col className="passport-module__col-teacher" /><col className="passport-module__col-deadline" /><col className="passport-module__col-status" /><col className="passport-module__col-grade" /><col className="passport-module__col-action" /></colgroup>
      <thead><tr><th>Название</th><th>Часы</th><th>Преподаватель</th><th>Дедлайн</th><th>Статус</th><th>Оценка</th><th aria-label="Действие" /></tr></thead>
      <tbody>{topics.map((topic, index) => {
        const status = continuing ? moduleNumber === 1 ? 'done' : moduleNumber === 2 ? index < 3 ? 'done' : index === 3 ? 'active' : null : null : null;
        const available = continuing ? moduleNumber === 2 && index === 3 : moduleNumber === 1 && index === 0;
        return <tr key={index}>
        <td>{topic.title}</td><td>{topic.hours} ак.ч</td>
        <td><span className="passport-module__teacher"><img src={topic.teacher.photo} width="20" height="20" alt="" />{topic.teacher.name}</span></td>
        <td>{topic.deadline}</td><td><TopicStatus state={status} /></td>
        <td>{continuing && status === 'done' ? 'Зачет' : ''}</td>
        <td>{available ? <a className="passport-module__go" href={lessonHref}>Перейти</a> : <button className="passport-module__go" type="button" disabled>Перейти</button>}</td>
      </tr>})}</tbody>
    </table>
  </div>;
}

function Curriculum({ continuing, lessonHref }) {
  const location = typeof window === 'undefined' ? undefined : window.location;
  const [activeTab, setActiveTab] = useState(() => {
    const showPlan = new URLSearchParams(location?.search).get('tab') === 'plan';
    return continuing && !showPlan ? 'Материалы' : 'Учебный план';
  });
  const [openModules, setOpenModules] = useState(() => new Set([Number(location?.hash.match(/^#passport-module-(\d+)$/)?.[1]) || (continuing ? 2 : 1)]));
  const toggleModule = number => setOpenModules(current => {
    const next = new Set(current);
    if (next.has(number)) next.delete(number); else next.add(number);
    return next;
  });
  return <section className="passport-curriculum" aria-label="Разделы паспорта курса">
    <div className="passport-curriculum__tabs" role="tablist" aria-label="Разделы паспорта курса">{curriculumTabs.map(tab => tab === 'Учебный план' || tab === 'Материалы' ? <button className="ds-tab-item passport-curriculum__tab" role="tab" aria-selected={activeTab === tab} data-state={activeTab === tab ? 'active' : 'default'} onClick={() => setActiveTab(tab)} key={tab}>{tab}</button> : <span className="ds-tab-item passport-curriculum__tab" data-state="default" key={tab}>{tab}</span>)}</div>
    {activeTab === 'Материалы' ? <PassportMaterials lessonHref={lessonHref} continuing={continuing} /> : <div className="passport-curriculum__modules">
      {courseModules.map((module, index) => <article className="passport-module" id={`passport-module-${module.number}`} data-open={openModules.has(module.number)} key={module.number}>
        <button className="passport-module__toggle" type="button" aria-expanded={openModules.has(module.number)} aria-controls={`passport-module-${module.number}-topics`} onClick={() => toggleModule(module.number)}>
          <span className="passport-module__main">
            <img className="passport-module__icon" src={`/assets/lesson/${continuing ? index === 0 ? 'progress-complete-16' : index === 1 ? 'progress-half-16' : 'progress-16' : 'progress-16'}.svg`} width="20" height="20" alt="" />
            <span className="passport-module__text"><span className="passport-module__title">{module.title}</span><span className="passport-module__meta">{module.topics.length} тем <span aria-hidden="true">•</span> {module.hours} акад.ч</span></span>
          </span>
          <span className="passport-module__status"><span>{continuing && index === 0 ? 5 : continuing && index === 1 ? 3 : 0} из {module.topics.length}</span><span className="passport-module__track" aria-hidden="true">{continuing && index < 2 && <span className="passport-module__track-fill" style={{ width: `${index === 0 ? 100 : 60}%` }} />}</span><img src={openModules.has(module.number) ? '/assets/lesson/chevron-up-16.svg' : '/assets/lesson/chevron-down-primary-16.svg'} width="20" height="20" alt="" /></span>
        </button>
        {openModules.has(module.number) && <ModuleTopics moduleNumber={module.number} topics={module.topics} continuing={continuing} lessonHref={lessonHref} />}
      </article>)}
      <article className="passport-module passport-module--final">
        <div className="passport-module__main">
          <img className="passport-module__icon" src="/assets/lesson/progress-16.svg" width="20" height="20" alt="" />
          <div className="passport-module__text"><h2>Итоговое тестирование по дисциплине</h2><p>2 акад.ч</p></div>
        </div>
        <Button className="passport-module__final-button" size="s" disabled>Перейти</Button>
      </article>
    </div>}
  </section>;
}

export default function CoursePassport({ continuing = false }) {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const isContinuing = continuing || (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('from') === 'continue');
  const homeHref = `/features/main/${isContinuing ? 'learning-continue' : 'learning-entry'}.html`;
  const lessonHref = `/features/main/lesson-completed${isContinuing ? '-continue' : ''}.html`;
  return <div className={`lesson-page passport-page${isContinuing ? ' passport-page--continuing' : ''}`} data-menu-state={menuCollapsed ? 'hidden' : 'type4'}>
    <CourseMenu collapsed={menuCollapsed} onCollapse={() => setMenuCollapsed(value => !value)} initialModuleOpen={isContinuing} initialTopicSelected={isContinuing} activeModule={isContinuing ? 2 : 1} activeTopic={isContinuing ? 4 : 1} homeHref={homeHref} />
    <div className="lesson-page__column">
      <Topbar balance={isContinuing ? 36 : 0} />
      <main className="lesson-main passport-main">
        <Breadcrumbs coursePassport homeHref={homeHref} />
        <div className="passport-summary"><CourseInformation lessonHref={lessonHref} continuing={isContinuing} /><CourseProgress continuing={isContinuing} /></div>
        <Curriculum continuing={isContinuing} lessonHref={lessonHref} />
      </main>
      <footer className="lesson-page__copyright">АНО "Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского" © 2026</footer>
    </div>
  </div>;
}
