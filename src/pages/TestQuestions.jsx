import React, { useEffect, useRef, useState } from 'react';
import Topbar from '../components/Topbar';
import { Button } from '../components/DesignSystem';
import Pagination from '../components/Pagination';
import { TestCancellationDialog } from '../components/TestDialogs';
import { clearActiveAttempt, getRemainingAttempts, loadOrStartActiveAttempt, saveActiveAttempt, setRemainingAttempts } from '../data/testAttempts';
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

function RemainingTime({ endsAt }) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const seconds = endsAt && now ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : 30 * 60;
  const value = `00:${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  return <div className="test-remaining"><span>Осталось времени</span><span className="test-remaining__chip" role="timer" aria-label={`Осталось времени ${value}`}>{value}</span></div>;
}

function TestQuestion({ question, number, selectedAnswers, onAnswerChange, disabled }) {
  return <fieldset className="test-question" disabled={disabled}>
    <legend>{number}. {question.title}</legend>
    <div className="test-question__answers">
      {question.answers.map((answer, index) => {
        const answerId = `${number}-${index}`;
        return <label className="test-question__option" key={answer}>
          <span className="test-question__check-wrap">
            <input type="checkbox" name={`question-${number}`} value={String(index)} checked={selectedAnswers.includes(answerId)} onChange={event => onAnswerChange(answerId, event.target.checked)} />
          </span>
          <span>{String.fromCharCode(65 + index)}. {answer}</span>
        </label>;
      })}
    </div>
  </fieldset>;
}

export default function TestQuestions({ continuing = false }) {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [cancellationOpen, setCancellationOpen] = useState(false);
  const [attempt, setAttempt] = useState(null);
  const leaving = useRef(false);
  const suffix = continuing ? '-continue' : '';
  const lessonHref = `/features/main/lesson-completed${suffix}.html`;
  const hasAttempts = getRemainingAttempts(continuing) > 0;
  const moduleNumber = continuing ? 2 : 1;
  const topicNumber = continuing ? 4 : 1;
  const homeHref = `/features/main/learning-${continuing ? 'continue' : 'entry'}.html`;

  useEffect(() => {
    if (!hasAttempts) {
      clearActiveAttempt(continuing);
      window.location.replace(lessonHref);
      return;
    }
    setAttempt(loadOrStartActiveAttempt(continuing));
  }, [continuing, hasAttempts, lessonHref]);

  function changeAnswer(answerId, checked) {
    const answers = checked
      ? [...attempt.answers, answerId]
      : attempt.answers.filter(answer => answer !== answerId);
    const updatedAttempt = { ...attempt, answers };
    saveActiveAttempt(continuing, updatedAttempt);
    setAttempt(updatedAttempt);
  }

  function finishAttempt(page) {
    if (leaving.current) return;
    leaving.current = true;
    clearActiveAttempt(continuing);
    const attempts = getRemainingAttempts(continuing);
    if (!attempts) {
      window.location.replace(lessonHref);
      return;
    }
    setRemainingAttempts(continuing, attempts - 1);
    window.location.replace(`/features/main/${page}${suffix}.html`);
  }

  function submitAnswers(event) {
    event.preventDefault();
    if (attempt?.answers.length) finishAttempt('test-result');
  }

  if (!hasAttempts) return null;

  return <div className="lesson-page test-page" data-menu-state={menuCollapsed ? 'hidden' : 'type4'}>
    <CourseMenu collapsed={menuCollapsed} onCollapse={() => setMenuCollapsed(value => !value)} activeModule={moduleNumber} activeTopic={topicNumber} homeHref={homeHref} />
    <div className="lesson-page__column">
      <Topbar balance={continuing ? 36 : 0} />
      <main className="lesson-main test-main">
        <Breadcrumbs homeHref={homeHref} moduleNumber={moduleNumber} topicNumber={topicNumber} />
        <CourseSteps current="Тестирование" />
        <article className="lesson-article test-article">
          <form className="test-article__inner" onSubmit={submitAnswers}>
            <header className="test-article__header"><h1>Тема {topicNumber}. Тестовые вопросы</h1><RemainingTime endsAt={attempt?.endsAt} /></header>
            <div className="test-question-list">{questions.map((question, index) => <TestQuestion key={question.title} question={question} number={index + 1} selectedAnswers={attempt?.answers ?? []} onAnswerChange={changeAnswer} disabled={!attempt} />)}</div>
            <Pagination className="test-pagination" page={1} pages={2} />
            <footer className="test-article__footer">
              <Button className="test-article__cancel" size="m" variant="ghost" onClick={() => setCancellationOpen(true)}>Отменить тестирование</Button>
              <Button size="m" type="submit" disabled={!attempt?.answers.length}>Далее</Button>
            </footer>
          </form>
        </article>
      </main>
      <footer className="lesson-page__copyright">АНО "Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского" © 2026</footer>
    </div>
    {cancellationOpen && <TestCancellationDialog onClose={() => setCancellationOpen(false)} onCancel={() => finishAttempt('lesson-completed')} />}
  </div>;
}
