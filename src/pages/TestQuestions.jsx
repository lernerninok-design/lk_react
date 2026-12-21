import React, { useEffect, useRef, useState } from 'react';
import Topbar from '../components/Topbar';
import { Button } from '../components/DesignSystem';
import Pagination from '../components/Pagination';
import { TestCancellationDialog, TestIntroductionDialog } from '../components/TestDialogs';
import { clearActiveAttempt, getRemainingAttempts, getSubmittedAnswers, loadOrStartActiveAttempt, saveActiveAttempt, saveSubmittedAnswers, setRemainingAttempts } from '../data/testAttempts';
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

const failedAnswers = ['1-0', '2-1'];
const answerReview = {
  1: { correct: 1, explanation: 'Правильный ответ B. Пересмотрите лекцию о семейных сценариях.' },
  2: { correct: 0, explanation: 'Правильный ответ A. Сначала отметьте повторяющиеся реакции и роли.' },
};

function RemainingTime({ endsAt, review }) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (review) return;
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [review]);
  const seconds = review ? 0 : endsAt && now ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : 30 * 60;
  const value = `00:${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  return <div className="test-remaining"><span>Осталось времени</span><span className="test-remaining__chip" role="timer" aria-label={`Осталось времени ${value}`}>{value}</span></div>;
}

function TestQuestion({ question, number, selectedAnswers, onAnswerChange, disabled, review, lessonHref }) {
  const feedback = review && review !== 'pending' ? answerReview[number] : null;
  return <fieldset className="test-question" disabled={disabled}>
    <legend>{number}. {question.title}</legend>
    <div className="test-question__answers">
      {question.answers.map((answer, index) => {
        const answerId = `${number}-${index}`;
        const selected = selectedAnswers.includes(answerId);
        const feedbackClass = feedback
          ? (index === feedback.correct ? ' test-question__option--correct' : selected ? ' test-question__option--incorrect' : '')
          : '';
        return <label className={`test-question__option${feedbackClass}`} key={answer}>
          <span className="test-question__check-wrap">
            <input type="checkbox" name={`question-${number}`} value={String(index)} checked={selected} onChange={event => onAnswerChange(answerId, event.target.checked)} />
          </span>
          <span>{String.fromCharCode(65 + index)}. {answer}</span>
        </label>;
      })}
      {feedback && <p className="test-question__explanation">{feedback.explanation} {number === 1 && <a href={lessonHref}>К лекции</a>}</p>}
    </div>
  </fieldset>;
}

export default function TestQuestions({ continuing = false, reviewFailed = false, retryAttempt = false }) {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [cancellationOpen, setCancellationOpen] = useState(false);
  const [attempt, setAttempt] = useState(null);
  const [retryOpen, setRetryOpen] = useState(false);
  const leaving = useRef(false);
  const suffix = continuing ? '-continue' : '';
  const lessonHref = `/features/main/lesson-completed${suffix}.html`;
  const reviewParam = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('review');
  const review = reviewFailed ? 'failed' : ['passed', 'pending'].includes(reviewParam) ? reviewParam : null;
  const fallbackAttempts = reviewFailed || retryAttempt ? 2 : undefined;
  const remainingAttempts = getRemainingAttempts(continuing, fallbackAttempts);
  const hasAttempts = remainingAttempts > 0;
  const selectedAnswers = reviewFailed ? failedAnswers
    : review ? getSubmittedAnswers(continuing, review === 'pending') : attempt?.answers ?? [];
  const resultHref = retryAttempt || review === 'pending'
    ? '/features/main/test-result-pending.html'
    : `/features/main/test-result${suffix}.html`;
  const moduleNumber = continuing ? 2 : 1;
  const topicNumber = continuing ? 4 : 1;
  const homeHref = `/features/main/learning-${continuing ? 'continue' : 'entry'}.html`;

  useEffect(() => {
    if (review) return;
    if (!hasAttempts) {
      clearActiveAttempt(continuing);
      window.location.replace(lessonHref);
      return;
    }
    setAttempt(loadOrStartActiveAttempt(continuing));
  }, [continuing, hasAttempts, lessonHref, review]);

  function changeAnswer(answerId, checked) {
    const answers = checked
      ? [...attempt.answers, answerId]
      : attempt.answers.filter(answer => answer !== answerId);
    const updatedAttempt = { ...attempt, answers };
    saveActiveAttempt(continuing, updatedAttempt);
    setAttempt(updatedAttempt);
  }

  function finishAttempt(href) {
    if (leaving.current) return;
    leaving.current = true;
    clearActiveAttempt(continuing);
    const attempts = getRemainingAttempts(continuing, fallbackAttempts);
    if (!attempts) {
      window.location.replace(lessonHref);
      return;
    }
    setRemainingAttempts(continuing, attempts - 1);
    window.location.replace(href);
  }

  function submitAnswers(event) {
    event.preventDefault();
    if (leaving.current || !attempt?.answers.length) return;
    saveSubmittedAnswers(continuing, attempt.answers, retryAttempt);
    finishAttempt(resultHref);
  }

  function startFailedRetry() {
    if (!getRemainingAttempts(continuing, 2)) return;
    clearActiveAttempt(continuing);
    window.location.href = '/features/main/test-questions-retry.html';
  }

  if (!review && !hasAttempts) return null;

  return <div className={`lesson-page test-page${review ? ' test-page--review' : ''}${reviewFailed ? ' test-page--failed-review' : ''}`} data-menu-state={menuCollapsed ? 'hidden' : 'type4'}>
    <CourseMenu collapsed={menuCollapsed} onCollapse={() => setMenuCollapsed(value => !value)} activeModule={moduleNumber} activeTopic={topicNumber} homeHref={homeHref} />
    <div className="lesson-page__column">
      <Topbar balance={continuing ? 36 : 0} />
      <main className="lesson-main test-main">
        <Breadcrumbs homeHref={homeHref} moduleNumber={moduleNumber} topicNumber={topicNumber} />
        <CourseSteps current={review ? 'Оценка' : 'Тестирование'} failed={reviewFailed} />
        <article className="lesson-article test-article">
          <form className="test-article__inner" onSubmit={submitAnswers}>
            <header className="test-article__header"><h1>Тема {topicNumber}. {review ? 'Разбор ответов' : 'Тестовые вопросы'}</h1><RemainingTime endsAt={attempt?.endsAt} review={review} /></header>
            {review && !selectedAnswers.length && <p>Ответы этой попытки недоступны.</p>}
            <div className="test-question-list">{questions.map((question, index) => <TestQuestion key={question.title} question={question} number={index + 1} selectedAnswers={selectedAnswers} onAnswerChange={changeAnswer} disabled={Boolean(review) || !attempt} review={review} lessonHref={lessonHref} />)}</div>
            {!review && <Pagination className="test-pagination" page={1} pages={2} />}
            {reviewFailed ? <footer className="test-article__footer">
              <Button className="test-article__cancel" size="m" variant="ghost" aria-haspopup="dialog" disabled={!hasAttempts} onClick={() => setRetryOpen(true)}>Повторить попытку ({remainingAttempts})</Button>
              <Button size="m" aria-haspopup="dialog" disabled={!hasAttempts} onClick={() => setRetryOpen(true)}>Далее</Button>
            </footer> : review ? <footer className="test-article__footer">
              <Button size="m" as="a" href={resultHref}>К результату</Button>
            </footer> : <footer className="test-article__footer">
              <Button className="test-article__cancel" size="m" variant="ghost" onClick={() => setCancellationOpen(true)}>Отменить тестирование</Button>
              <Button size="m" type="submit" disabled={!attempt?.answers.length}>Далее</Button>
            </footer>}
          </form>
        </article>
      </main>
      <footer className="lesson-page__copyright">АНО "Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского" © 2026</footer>
    </div>
    {cancellationOpen && <TestCancellationDialog onClose={() => setCancellationOpen(false)} onCancel={() => finishAttempt(lessonHref)} />}
    {retryOpen && <TestIntroductionDialog attempts={remainingAttempts} topicNumber={topicNumber} onClose={() => setRetryOpen(false)} onStart={startFailedRetry} />}
  </div>;
}
