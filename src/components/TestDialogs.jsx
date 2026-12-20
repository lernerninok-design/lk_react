import React, { useEffect, useEffectEvent, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Backdrop, Button } from './DesignSystem';

const testDetails = [
  { icon: 'question', title: 'В тесте 15 вопросов.', description: 'Может быть несколько правильных вариантов ответа' },
  { icon: 'pen', description: 'Учитывается лучший результат из всех попыток' },
  { icon: 'clock', title: 'Время на прохождение 30 минут.', description: 'Время не останавливается при выходе из теста' },
  { icon: 'like', title: 'Для получения зачета нужно набрать 80% правильных ответов' },
];

function TestDetailIcon({ name }) {
  return <span className="test-dialog__icon" aria-hidden="true"><span className={`test-dialog__icon-art test-dialog__icon-art--${name}`} /></span>;
}

function TestDialog({ onClose, title, description, children }) {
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
      const buttons = [...dialogRef.current.querySelectorAll('button:not(:disabled)')];
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (page) page.inert = previousInert;
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, []);

  return createPortal(<div className="test-dialog-layer">
    <Backdrop onClick={onClose} />
    <section ref={dialogRef} className="test-dialog" role="dialog" aria-modal="true" aria-labelledby="test-dialog-title" aria-describedby="test-dialog-description" tabIndex={-1}>
      <button className="test-dialog__close" type="button" aria-label="Закрыть" onClick={onClose}><span className="test-dialog__close-art" aria-hidden="true" /></button>
      <header className="test-dialog__header"><h2 id="test-dialog-title">{title}</h2><p id="test-dialog-description">{description}</p></header>
      {children}
    </section>
  </div>, document.body);
}

export function TestIntroductionDialog({ onClose, onStart, topicNumber, attempts }) {
  const attemptTitle = attempts
    ? `У Вас будет ${attempts} ${attempts === 1 ? 'попытка' : 'попытки'}.`
    : 'У Вас не осталось попыток.';
  return <TestDialog
    onClose={onClose}
    title={`Тема ${topicNumber}. Тестирование`}
    description="После изучения материала Вам необходимо пройти тестирование, чтобы получить оценку"
  >
    <div className="test-dialog__details">{testDetails.map(detail => <div className="test-dialog__row" key={detail.icon}>
      <TestDetailIcon name={detail.icon} />
      <div className="test-dialog__copy">
        <h3>{detail.icon === 'pen' ? attemptTitle : detail.title}</h3>
        {detail.description && <p>{detail.description}</p>}
      </div>
    </div>)}</div>
    <div className="test-dialog__footer">
      <Button className="test-dialog__start" size="m" onClick={onStart} disabled={!attempts}>Начать тестирование</Button>
    </div>
  </TestDialog>;
}

export function TestCancellationDialog({ onClose, onCancel }) {
  return <TestDialog
    onClose={onClose}
    title="Отменить тестирование?"
    description={<>После этого у вас останется на 1 попытку меньше.<br />Вы точно хотите отменить?</>}
  >
    <div className="test-dialog__footer test-dialog__footer--confirmation">
      <Button className="test-dialog__cancel" size="m" variant="ghost" onClick={onCancel}>Отменить</Button>
      <Button size="m" onClick={onClose}>Продолжить</Button>
    </div>
  </TestDialog>;
}
