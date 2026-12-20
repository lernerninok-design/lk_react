import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Topbar from '../components/Topbar';
import { Backdrop, Button } from '../components/DesignSystem';
import { CourseMenu, Breadcrumbs, CourseSteps, LessonIconButton, LessonFeedback } from '../components/LessonDesignSystem';
import { currentTopic } from '../data/courseCurriculum';
import '../styles/learning-entry.css';
import '../styles/lesson-completed.css';

const sections = [
  {
    heading: 'Как формируются семейные сценарии',
    paragraphs: [
      'Семейный сценарий — это повторяющийся способ строить отношения, который человек усваивает в раннем опыте. Он может проявляться в выборе партнёра, распределении ответственности, привычных реакциях на конфликт и ожиданиях от близких. Важно рассматривать такой сценарий как гипотезу для исследования, а не как неизменную черту личности.',
      'В клинической беседе обратите внимание на повторяющиеся эпизоды: кто первым замечает напряжение, кто пытается его снять и что происходит после ссоры. Полезно спросить: «Бывали ли похожие ситуации в других отношениях?» Так становится заметно, какую роль человек берёт на себя и каких последствий ожидает.',
      'Исследуйте, как в семье говорили о чувствах, просьбах и границах. Например, ребёнок мог привыкнуть отвечать за настроение взрослых или избегать несогласия, чтобы сохранить близость. Во взрослом возрасте эта стратегия иногда сохраняется, хотя обстоятельства уже изменились.',
      'Не делайте вывод по одному эпизоду. Сопоставьте рассказ человека с его текущими отношениями, обратите внимание на исключения и обсудите свои наблюдения бережно. Задача специалиста — помочь увидеть закономерность и пространство для выбора, а не назначить виновного.',
    ],
  },
  {
    heading: 'Как проявляется созависимая динамика',
    paragraphs: [
      'Созависимая динамика может проявляться, когда состояние одного человека становится главным ориентиром для решений другого. Человек постоянно отслеживает настроение близкого, откладывает собственные планы и чувствует вину, если не может исправить его переживания. Важны повторяемость и контекст.',
      'В разговоре уточните, как распределяются обязанности и кто принимает решения. Можно спросить: «Что вы делаете, когда близкий расстроен?» и «Что происходит, если вы говорите „нет“?» Ответы помогают отличить поддержку от отказа от своих потребностей.',
      'Обратите внимание на цикл: тревога за партнёра, попытка взять всё под контроль, временное облегчение и новое напряжение. Такой цикл может поддерживать привычные роли, даже если оба человека хотят перемен. Важно не сводить сложные отношения к одному ярлыку и не делать выводов за человека.',
      'Обсудите вместе, какие действия помогают сохранять контакт, а какие усиливают истощение. Дайте место чувствам обоих участников и выясните, где возможны небольшие изменения. Цель исследования — понять, как устроено взаимодействие, прежде чем выбирать дальнейшую работу.',
    ],
  },
  {
    heading: 'Работа со сценарием в терапии',
    paragraphs: [
      'Терапевтическая работа начинается с совместного описания повторяющегося эпизода. Выберите конкретную ситуацию и восстановите её последовательность: что произошло, какие чувства возникли, как человек ответил и чем закончился разговор. Это помогает увидеть знакомую реакцию.',
      'Затем исследуйте ожидания, которые запускают знакомую реакцию. Например, за страхом отказать может стоять убеждение, что несогласие разрушит близость. Обсудите, подтверждается ли это ожидание сейчас и какую функцию выполняет прежняя реакция.',
      'Следующий шаг — найти посильную альтернативу. Человек может потренироваться замечать свои потребности, яснее говорить о границах или просить о поддержке, не беря на себя ответственность за чувства другого.',
    ],
  },
];

const testDetails = [
  { icon: 'question', title: 'В тесте 15 вопросов.', description: 'Может быть несколько правильных вариантов ответа' },
  { icon: 'pen', title: 'У Вас будет 3 попытки.', description: 'Учитывается лучший результат из всех попыток' },
  { icon: 'clock', title: 'Время на прохождение 30 минут.', description: 'Время не останавливается при выходе из теста' },
  { icon: 'like', title: 'Для получения зачета нужно набрать 80% правильных ответов' },
];

function TestDetailIcon({ name }) {
  return <span className="test-dialog__icon" aria-hidden="true"><span className={`test-dialog__icon-art test-dialog__icon-art--${name}`} /></span>;
}

export function TestIntroductionDialog({ onClose, onStart, topicNumber }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    const onKeyDown = event => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const buttons = [...dialogRef.current.querySelectorAll('button')];
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKeyDown); previousFocus?.focus?.(); };
  }, [onClose]);

  return createPortal(<div className="test-dialog-layer">
    <Backdrop onClick={onClose} />
    <section ref={dialogRef} className="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-dialog-title" aria-describedby="test-dialog-description" tabIndex={-1}>
      <button className="test-dialog__close" type="button" aria-label="Закрыть" onClick={onClose}><span className="test-dialog__close-art" aria-hidden="true" /></button>
      <header className="test-dialog__header"><h2 id="test-dialog-title">Тема {topicNumber}. Тестирование</h2><p id="test-dialog-description">После изучения материала Вам необходимо пройти тестирование, чтобы получить оценку</p></header>
      <div className="test-dialog__details">{testDetails.map(detail => <div className="test-dialog__row" key={detail.icon}><TestDetailIcon name={detail.icon} /><div className="test-dialog__copy"><h3>{detail.title}</h3>{detail.description && <p>{detail.description}</p>}</div></div>)}</div>
      <div className="test-dialog__footer"><Button className="test-dialog__start" size="m" onClick={onStart}>Начать тестирование</Button></div>
    </section>
  </div>, document.body);
}

export default function LessonCompleted({ continuing = false }) {
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [testIntroductionOpen, setTestIntroductionOpen] = useState(false);
  const readKey = `lessonRead-${continuing ? 'continue' : 'entry'}`;
  const [read, setRead] = useState(() => typeof window !== 'undefined' && window.sessionStorage.getItem(readKey) === 'true');
  useEffect(() => {
    const markAtEnd = () => {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        setRead(true);
        window.sessionStorage.setItem(readKey, 'true');
      }
    };
    window.addEventListener('scroll', markAtEnd, { passive: true });
    return () => window.removeEventListener('scroll', markAtEnd);
  }, [readKey]);
  const moduleNumber = continuing ? 2 : 1;
  const topicNumber = continuing ? 4 : 1;
  const homeHref = `/features/main/learning-${continuing ? 'continue' : 'entry'}.html`;
  return <div className="lesson-page" data-menu-state={menuCollapsed ? 'hidden' : 'type4'}>
    <CourseMenu collapsed={menuCollapsed} onCollapse={() => setMenuCollapsed(value => !value)} activeModule={moduleNumber} activeTopic={topicNumber} homeHref={homeHref} />
    <div className="lesson-page__column">
      <Topbar balance={continuing ? 36 : 0} />
      <main className="lesson-main">
        <Breadcrumbs homeHref={homeHref} moduleNumber={moduleNumber} topicNumber={topicNumber} />
        <CourseSteps />
        <article className="lesson-article">
          <div className="lesson-article__inner">
            <header className="lesson-article__header">
              <div><h1>{currentTopic(continuing).title}</h1><p className="lesson-article__time"><span>Время изучения: 1 час 30 минут</span><span className="lesson-time-dot" aria-hidden="true" /><span>2 акад. часа</span></p></div>
              <div className="lesson-article__tools">
                <span className="lesson-read-status" data-read={read} role="status">
                  {read && <span>Прочитана</span>}
                  <span className="lesson-read-status__badge" role={read ? undefined : 'img'} aria-label={read ? undefined : 'Лекция не прочитана'} aria-hidden={read || undefined}>
                    <span className="lesson-icon-button__icon lesson-icon-button__icon--check" />
                  </span>
                </span>
                <LessonIconButton icon="bookmark" label={saved ? 'Удалить из закладок' : 'Добавить в закладки'} pressed={saved} onClick={() => setSaved(value => !value)} />
              </div>
            </header>
            <div className="lesson-article__body">{sections.map(section => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}</div>
            <footer className="lesson-article__footer"><LessonFeedback /><Button className="lesson-next" size="m" onClick={() => setTestIntroductionOpen(true)}>Следующее задание</Button></footer>
          </div>
        </article>
      </main>
      <footer className="lesson-page__copyright">АНО "Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского" © 2026</footer>
    </div>
    {testIntroductionOpen && <TestIntroductionDialog topicNumber={topicNumber} onClose={() => setTestIntroductionOpen(false)} onStart={() => { window.location.href = `/features/main/test-questions${continuing ? '-continue' : ''}.html`; }} />}
  </div>;
}
