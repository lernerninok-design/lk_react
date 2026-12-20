import React, { useEffect, useEffectEvent, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Topbar from '../components/Topbar';
import { Backdrop, Button } from '../components/DesignSystem';
import { CourseMenu, Breadcrumbs, CourseSteps } from '../components/LessonDesignSystem';
import { TestIntroductionDialog } from '../components/TestDialogs';
import useTestRetry from '../components/useTestRetry';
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

function ResultReviewDialog({ onClose, homeHref, passportHref }) {
  const dialogRef = useRef(null);
  const dismiss = useEffectEvent(() => onClose());
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const page = document.getElementById('root');
    const previousInert = page?.inert;
    document.body.style.overflow = 'hidden';
    if (page) page.inert = true;
    dialogRef.current?.focus();
    const onKeyDown = event => {
      if (event.key === 'Escape') dismiss();
      if (event.key !== 'Tab') return;
      const controls = [...dialogRef.current.querySelectorAll('button, a')];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; if (page) page.inert = previousInert; document.removeEventListener('keydown', onKeyDown); previousFocus?.focus?.(); };
  }, []);

  return createPortal(<div className="result-dialog-layer">
    <Backdrop onClick={onClose} />
    <section ref={dialogRef} className="result-dialog" role="dialog" aria-modal="true" aria-labelledby="result-dialog-title" aria-describedby="result-dialog-description" tabIndex={-1}>
      <button className="test-dialog__close" type="button" aria-label="Закрыть" onClick={onClose}><span className="test-dialog__close-art" aria-hidden="true" /></button>
      <header className="result-dialog__notice"><h2 id="result-dialog-title">Ваши результаты<br />отправлены на проверку!</h2><p id="result-dialog-description">Преподаватель проверит результаты<br />в течение 48 часов</p></header>
      <img className="result-dialog__illustration" src="/assets/test-result-review-illustration.png" width="128" height="98" alt="" />
      <div className="result-dialog__actions"><Button as="a" href={passportHref} className="result-dialog__passport" size="m">В паспорт курса</Button><Button as="a" href={homeHref} size="m">Следующая тема</Button></div>
    </section>
  </div>, document.body);
}

export default function TestResult({ continuing = false, failed = false, pending = false }) {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const suffix = continuing ? '-continue' : '';
  const moduleNumber = continuing ? 2 : 1;
  const topicNumber = continuing ? 4 : 1;
  const homeHref = `/features/main/learning-${continuing ? 'continue' : 'entry'}.html`;
  const passportHref = `/features/main/course-passport${suffix}.html`;
  const questionsHref = pending ? '/features/main/test-questions-retry.html' : `/features/main/test-questions${suffix}.html`;
  const retry = useTestRetry(continuing, pending ? 1 : 2, questionsHref);
  const resultState = pending ? 'pending' : failed ? 'failed' : 'passed';
  const statusText = pending ? 'В ожидании' : failed ? 'Тест не пройден' : 'Тест пройден';
  const statusIcon = pending ? 'clock' : failed ? 'cross' : 'check';
  const score = pending ? '–' : failed ? 10 : 36;
  const medal = pending ? 'test-result-medal-pending' : failed ? 'test-result-medal-failed' : 'test-result-medal';
  const medalAlt = pending ? 'Жёлтая медаль с часами' : failed ? 'Красная медаль с кубком' : 'Голубая медаль с кубком';

  return <div className={`lesson-page result-page result-page--${resultState}`} data-menu-state={menuCollapsed ? 'hidden' : 'type4'}>
    <CourseMenu collapsed={menuCollapsed} onCollapse={() => setMenuCollapsed(value => !value)} activeModule={moduleNumber} activeTopic={topicNumber} homeHref={homeHref} />
    <div className="lesson-page__column">
      <Topbar balance={continuing ? 36 : 0} />
      <main className="lesson-main result-main">
        <Breadcrumbs homeHref={homeHref} moduleNumber={moduleNumber} topicNumber={topicNumber} />
        <CourseSteps current="Оценка" failed={failed} />
        <article className="lesson-article result-article">
          <div className="result-article__inner">
            <header className="result-header"><h1>Результаты тестирования</h1><span className="result-status"><span className={`result-status__${statusIcon}`} aria-hidden="true" />{statusText}</span></header>
            <section className="result-score" aria-label="Результат тестирования">
              <div className="result-score__summary">
                <h2>Ваш результат:</h2><p className="result-score__value"><strong>{score}</strong><span>из 40 баллов</span></p>
                {!pending && <p className="result-score__congratulations">{failed ? '🙈 Кажется что-то пошло не так...' : '🔥 Молодец! Вы справились с тестированием!'}</p>}
              </div>
              <img className="result-score__medal" src={`/assets/${medal}.png`} width="215" height="234" alt={medalAlt} />
            </section>
            <div className="result-actions">{(failed ? actions.slice(2) : pending ? actions.slice(1) : actions).map(action => <ResultAction key={action.label} {...action} />)}</div>
            <footer className="result-footer">
              <Button className="result-footer__retry" size="m" variant="ghost" aria-haspopup={failed ? undefined : "dialog"} disabled={failed || !retry.attempts} onClick={retry.show}>Повторить попытку ({retry.attempts})</Button>
              {pending && <Button className="result-footer__next" size="m" onClick={() => setReviewDialogOpen(true)}>Отправить на проверку</Button>}
              {failed && <Button as="a" href="/features/main/test-answers-failed.html" className="result-footer__next" size="m">Разобрать ответы</Button>}
              {!failed && !pending && <Button as="a" href={homeHref} className="result-footer__next" size="m">Следующая тема</Button>}
            </footer>
          </div>
        </article>
      </main>
      <footer className="lesson-page__copyright">АНО "Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского" © 2026</footer>
    </div>
    {retry.open && <TestIntroductionDialog attempts={retry.attempts} topicNumber={topicNumber} onClose={retry.close} onStart={retry.start} />}
    {reviewDialogOpen && <ResultReviewDialog onClose={() => setReviewDialogOpen(false)} homeHref={homeHref} passportHref={passportHref} />}
  </div>;
}
