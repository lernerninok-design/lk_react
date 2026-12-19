import React, { useEffect, useRef, useState } from 'react';
import Topbar from '../components/Topbar';
import { Button } from '../components/DesignSystem';
import { CourseMenu, Breadcrumbs, CourseSteps } from '../components/LessonDesignSystem';
import { TestIntroductionDialog } from './LessonCompleted';
import '../styles/learning-entry.css';
import '../styles/lesson-completed.css';
import '../styles/test-result.css';

const actions = [
  { icon: 'bolt', title: 'Лучше, чем у 75% учеников по этому же курсу!', description: 'Мы начислим вам дополнительные бонусы и баллы', label: 'Проверить рейтинг' },
  { icon: 'list', title: 'Разбор ответов', description: 'Посмотрите свои ответы с пояснениями к вопросам', label: 'Смотреть ответы' },
  { icon: 'dialog', title: 'Задать вопрос преподавателю', description: 'При необходимости Вы можете прикрепить сообщение', label: 'Задать вопрос' },
];

function ActionIcon({ name }) {
  return <span className="result-action__icon" aria-hidden="true"><span className={`result-action__art result-action__art--${name}`} /></span>;
}

function ResultAction({ icon, title, description, label }) {
  return <div className="result-action">
    <ActionIcon name={icon} />
    <div className="result-action__copy"><h2>{title}</h2><p>{description}</p></div>
    <Button className="result-action__link" size="s" variant="ghost" aria-disabled="true">{label}<span aria-hidden="true" className="result-action__chevron" /></Button>
  </div>;
}

export default function TestResult({ continuing = false }) {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [retryOpen, setRetryOpen] = useState(false);
  const [testIntroductionOpen, setTestIntroductionOpen] = useState(false);
  const retryRef = useRef(null);
  useEffect(() => {
    const close = event => { if (!retryRef.current?.contains(event.target)) setRetryOpen(false); };
    const escape = event => { if (event.key === 'Escape') setRetryOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', escape); };
  }, []);
  const moduleNumber = continuing ? 2 : 1;
  const topicNumber = continuing ? 4 : 1;
  const homeHref = `/features/main/learning-${continuing ? 'continue' : 'entry'}.html`;
  return <div className="lesson-page result-page" data-menu-state={menuCollapsed ? 'hidden' : 'type4'}>
    <CourseMenu collapsed={menuCollapsed} onCollapse={() => setMenuCollapsed(value => !value)} activeModule={moduleNumber} activeTopic={topicNumber} homeHref={homeHref} />
    <div className="lesson-page__column">
      <Topbar balance={continuing ? 36 : 0} />
      <main className="lesson-main result-main">
        <Breadcrumbs homeHref={homeHref} moduleNumber={moduleNumber} topicNumber={topicNumber} />
        <CourseSteps current="Оценка" />
        <article className="lesson-article result-article">
          <div className="result-article__inner">
            <header className="result-header"><h1>Результаты тестирования</h1><span className="result-status"><span className="result-status__check" aria-hidden="true" />Тест пройден</span></header>
            <section className="result-score" aria-label="Результат тестирования"><div className="result-score__summary"><h2>Ваш результат:</h2><p className="result-score__value"><strong>36</strong><span>из 40 баллов</span></p><p className="result-score__congratulations">🔥 Молодец! Вы справились с тестированием!</p></div><img className="result-score__medal" src="/assets/test-result-medal.png" width="215" height="234" alt="Голубая медаль с кубком" /></section>
            <div className="result-actions">{actions.map(action => <ResultAction key={action.label} {...action} />)}</div>
            <footer className="result-footer"><div className="result-footer__retry-wrap" ref={retryRef}><Button className="result-footer__retry" size="m" variant="ghost" aria-expanded={retryOpen} aria-controls="result-retry-menu" onClick={() => setRetryOpen(value => !value)}>Повторить попытку (2)<span className="result-footer__retry-chevron" aria-hidden="true" /></Button>{retryOpen && <div className="result-footer__retry-menu" id="result-retry-menu" role="menu"><button type="button" role="menuitem" onClick={() => { setRetryOpen(false); setTestIntroductionOpen(true); }}>Начать новую попытку</button></div>}</div><Button as="a" href={homeHref} className="result-footer__next" size="m">Следующая тема</Button></footer>
          </div>
        </article>
      </main>
      <footer className="lesson-page__copyright">АНО "Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского" © 2026</footer>
    </div>
    {testIntroductionOpen && <TestIntroductionDialog topicNumber={topicNumber} onClose={() => setTestIntroductionOpen(false)} onStart={() => { window.location.href = `/features/main/test-questions${continuing ? '-continue' : ''}.html`; }} />}
  </div>;
}
