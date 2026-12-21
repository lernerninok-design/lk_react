import React, { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/LessonDesignSystem';
import { Button } from '../components/DesignSystem';
import Topbar from '../components/Topbar';
import Sidebar from '../components/Sidebar';
import { parallelCourse } from '../data/parallelCourse';
import '../styles/learning-entry.css';
import '../styles/lesson-completed.css';

const homeHref = '/features/main/learning-continue.html';

export default function ParallelCourse({ passport = false }) {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    document.title = passport ? parallelCourse.title : parallelCourse.topic;
  }, [passport]);
  return <div className={`canvas${collapsed ? ' sidebar-collapsed' : ''}`}>
    <Topbar balance={36} />
    <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} initialNav="current" continuing />
    <main className="main-shell">
      <Breadcrumbs coursePassport={passport} homeHref={homeHref} moduleNumber={3} topicNumber={3} title={parallelCourse.title} courseHref={parallelCourse.passportHref} topicHref={parallelCourse.passportHref} />
      <article className="lesson-article">
        <div className="lesson-article__inner">
          <header className="lesson-article__header">
            <div>
              <h1>{passport ? parallelCourse.title : parallelCourse.topic}</h1>
              <p>{passport ? 'Прогресс курса — 32%' : 'Модуль 3 · Занятие 3 из 15'}</p>
            </div>
          </header>
          {passport && <p>{parallelCourse.topic}</p>}
          {!passport && <p>Материал этой темы пока не добавлен в демоверсию.</p>}
          <footer className="lesson-article__footer">
            <Button as="a" href={`${homeHref}?tab=current`} variant="ghost">К текущим курсам</Button>
            <Button as="a" href={passport ? parallelCourse.lessonHref : parallelCourse.passportHref} size="m">
              {passport ? 'Продолжить обучение' : 'В паспорт курса'}
            </Button>
          </footer>
        </div>
      </article>
    </main>
  </div>;
}
