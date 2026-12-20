import React, { useEffect, useRef, useState } from 'react';
import Topbar from '../components/Topbar';
import { Button } from '../components/DesignSystem';
import Pagination from '../components/Pagination';
import useTestRetry from '../components/useTestRetry';
import { TestCancellationDialog, TestIntroductionDialog } from '../components/TestDialogs';
import { getRemainingAttempts, setRemainingAttempts } from '../data/testAttempts';
import { CourseMenu, Breadcrumbs, CourseSteps } from '../components/LessonDesignSystem';
import '../styles/learning-entry.css';
import '../styles/lesson-completed.css';
import '../styles/test-questions.css';

const questions = [
  { title: 'Что называют семейным сценарием?', answers: ['разовую семейную ссору', 'повторяющийся способ строить отношения', 'семейную традицию праздников'] },
  { title: 'С чего начать исследование семейного сценария?', answers: ['заметить повторяющиеся реакции и роли', 'сразу найти виновного в семье', 'игнорировать историю отношений'] },
  { title: 'Что может указывать на созависимую динамику?', answers: ['умение обозначать свои границы', 'обсуждение совместных планов', 'постоянный отказ от своих потребностей ради близкого'] },
  { title: 'Как специалист исследует повторяющийся сценарий?', answers: ['сразу предлагает готовый диагноз', 'уточняет историю отношений и повторяющиеся эпизоды', 'оценивает поступки близких без рассказа клиента'] },
  { title: 'Когда полезно обсудить личные границы?', answers: ['когда человек регулярно забывает о собственных потребностях', 'только после разрыва отношений', 'когда за него решают другие'] },
  { title: 'Что может измениться в результате работы со сценарием?', answers: ['все разногласия исчезнут навсегда', 'появится полный контроль над близкими', 'появится выбор реакции вместо привычного автоматизма'] },
];

function RemainingTime({ reviewFailed = false }) {
  const [seconds, setSeconds] = useState(29 * 60 + 59);
  useEffect(() => {
    if (reviewFailed) return;
    const timer = window.setInterval(() => setSeconds(value => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [reviewFailed]);
  const value = reviewFailed ? '00:00:00' : `00:${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  return <div className="test-remaining"><span>Осталось времени</span><span className="test-remaining__chip" role="timer" aria-label={`Осталось времени ${value}`}>{value}</span></div>;
}

function TestQuestion({ question, number, reviewFailed = false }) {
  const selectedWrong = number === 1 ? 0 : number === 2 ? 1 : -1;
  const correct = number === 1 ? 1 : number === 2 ? 0 : -1;
  return <fieldset className="test-question"><legend>{number}. {question.title}</legend><div className="test-question__answers">{question.answers.map((answer, index) => <label className={`test-question__option${reviewFailed && index === selectedWrong ? ' test-question__option--incorrect' : ''}${reviewFailed && index === correct ? ' test-question__option--correct' : ''}`} key={answer}><span className="test-question__check-wrap"><input type="checkbox" name={`question-${number}`} value={String(index)} defaultChecked={reviewFailed && index === selectedWrong} disabled={reviewFailed} readOnly={reviewFailed} /></span><span>{String.fromCharCode(65 + index)}. {answer}</span></label>)}
  {reviewFailed && number === 1 && <p className="test-question__explanation">Правильный ответ B. Пересмотрите пожалуйста лекцию. <a href="/features/main/lesson-completed-continue.html">Ссылка</a></p>}
  {reviewFailed && number === 2 && <p className="test-question__explanation">Правильный ответ A. В задании 1 есть список правильных утверждений, перечитайте еще раз на основании примера. <span className="test-question__reference">Ссылка</span></p>}
  </div></fieldset>;
}

function FailedReviewFooter({ continuing, topicNumber }) {
  const retry = useTestRetry(continuing, 2, '/features/main/test-questions-retry.html');
  return <>
    <footer className="test-article__footer">
      <Button className="test-article__cancel" size="m" variant="ghost" aria-haspopup="dialog" disabled={!retry.attempts} onClick={retry.show}>Повторить попытку ({retry.attempts})</Button>
      <Button size="m" aria-haspopup="dialog" disabled={!retry.attempts} onClick={retry.show}>Далее</Button>
    </footer>
    {retry.open && <TestIntroductionDialog attempts={retry.attempts} topicNumber={topicNumber} onClose={retry.close} onStart={retry.start} />}
  </>;
}

export default function TestQuestions({ continuing = false, reviewFailed = false, retryAttempt = false }) {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [cancellationOpen, setCancellationOpen] = useState(false);
  const leaving = useRef(false);
  const suffix = continuing ? '-continue' : '';
  const lessonHref = `/features/main/lesson-completed${suffix}.html`;
  const fallbackAttempts = retryAttempt ? 2 : undefined;
  const hasAttempts = reviewFailed || getRemainingAttempts(continuing, fallbackAttempts) > 0;
  const resultHref = retryAttempt ? '/features/main/test-result-pending.html' : `/features/main/test-result${suffix}.html`;
  const moduleNumber = continuing ? 2 : 1;
  const topicNumber = continuing ? 4 : 1;
  const homeHref = `/features/main/learning-${continuing ? 'continue' : 'entry'}.html`;

  useEffect(() => {
    if (!hasAttempts) window.location.replace(lessonHref);
  }, [hasAttempts, lessonHref]);

  function finishAttempt(href) {
    if (leaving.current) return;
    leaving.current = true;
    const attempts = getRemainingAttempts(continuing, fallbackAttempts);
    if (!attempts) {
      window.location.replace(lessonHref);
      return;
    }
    setRemainingAttempts(continuing, attempts - 1);
    window.location.replace(href);
  }

  if (!hasAttempts) return null;

  return <div className={`lesson-page test-page${reviewFailed ? ' test-page--review' : ''}`} data-menu-state={menuCollapsed ? 'hidden' : 'type4'}>
    <CourseMenu collapsed={menuCollapsed} onCollapse={() => setMenuCollapsed(value => !value)} activeModule={moduleNumber} activeTopic={topicNumber} homeHref={homeHref} />
    <div className="lesson-page__column">
      <Topbar balance={continuing ? 36 : 0} />
      <main className="lesson-main test-main">
        <Breadcrumbs homeHref={homeHref} moduleNumber={moduleNumber} topicNumber={topicNumber} />
        <CourseSteps current={reviewFailed ? "Оценка" : "Тестирование"} failed={reviewFailed} />
        <article className="lesson-article test-article">
          <div className="test-article__inner">
            <header className="test-article__header"><h1>Тема {topicNumber}. Тестовые вопросы</h1><RemainingTime reviewFailed={reviewFailed} /></header>
            <div className="test-question-list">{questions.map((question, index) => <TestQuestion key={question.title} question={question} number={index + 1} reviewFailed={reviewFailed} />)}</div>
            <Pagination className="test-pagination" page={1} pages={2} />
            {reviewFailed ? <FailedReviewFooter continuing={continuing} topicNumber={topicNumber} /> : <footer className="test-article__footer">
              <Button className="test-article__cancel" size="m" variant="ghost" onClick={() => setCancellationOpen(true)}>Отменить тестирование</Button>
              <Button size="m" onClick={() => finishAttempt(resultHref)}>Далее</Button>
            </footer>}
          </div>
        </article>
      </main>
      <footer className="lesson-page__copyright">АНО "Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского" © 2026</footer>
    </div>
    {cancellationOpen && <TestCancellationDialog onClose={() => setCancellationOpen(false)} onCancel={() => finishAttempt(lessonHref)} />}
  </div>;
}
