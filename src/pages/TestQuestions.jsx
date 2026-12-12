import React, { useEffect, useState } from 'react';
import Topbar from '../components/Topbar';
import { Button } from '../components/DesignSystem';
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

function RemainingTime() {
  const [seconds, setSeconds] = useState(29 * 60 + 59);
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds(value => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const value = `00:${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  return <div className="test-remaining"><span>Осталось времени</span><span className="test-remaining__chip" role="timer" aria-label={`Осталось времени ${value}`}>{value}</span></div>;
}

function TestQuestion({ question, number }) {
  return <fieldset className="test-question"><legend>{number}. {question.title}</legend><div className="test-question__answers">{question.answers.map((answer, index) => <label className="test-question__option" key={answer}><span className="test-question__check-wrap"><input type="checkbox" name={`question-${number}`} value={String(index)} /></span><span>{String.fromCharCode(65 + index)}. {answer}</span></label>)}</div></fieldset>;
}

function TestPagination() {
  return <nav className="test-pagination" aria-label="Страницы вопросов"><button type="button" className="test-pagination__arrow" aria-label="Предыдущая страница" disabled><span className="test-pagination__chevron test-pagination__chevron--left" aria-hidden="true" /></button><button type="button" className="test-pagination__page" aria-current="page">1</button><button type="button" className="test-pagination__page" aria-label="Страница 2" aria-disabled="true">2</button><button type="button" className="test-pagination__arrow" aria-label="Следующая страница" aria-disabled="true"><span className="test-pagination__chevron test-pagination__chevron--right" aria-hidden="true" /></button></nav>;
}

export default function TestQuestions() {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  return <div className="lesson-page test-page" data-menu-state={menuCollapsed ? 'hidden' : 'type4'}>
    <CourseMenu collapsed={menuCollapsed} onCollapse={() => setMenuCollapsed(value => !value)} />
    <div className="lesson-page__column">
      <Topbar balance={0} />
      <main className="lesson-main test-main">
        <Breadcrumbs />
        <CourseSteps current="Тестирование" />
        <article className="lesson-article test-article">
          <div className="test-article__inner">
            <header className="test-article__header"><h1>Тема 1. Тестовые вопросы</h1><RemainingTime /></header>
            <div className="test-question-list">{questions.map((question, index) => <TestQuestion key={question.title} question={question} number={index + 1} />)}</div>
            <TestPagination />
            <footer className="test-article__footer"><Button className="test-article__cancel" size="m" variant="ghost" onClick={() => { window.location.href = '/features/main/lesson-completed.html'; }}>Отменить</Button><Button size="m">Далее</Button></footer>
          </div>
        </article>
      </main>
      <footer className="lesson-page__copyright">АНО "Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского" © 2026</footer>
    </div>
  </div>;
}
