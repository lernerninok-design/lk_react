import React, { useEffect, useRef, useState } from 'react';
import { Button } from './DesignSystem';

const headings = {
  rating: 'Рейтинг по курсу',
  question: 'Задать вопрос преподавателю',
  submitted: 'Ваши результаты отправлены на проверку!',
};

export default function TestResultDialog({ kind, continuing, passportHref, homeHref, onClose }) {
  const ref = useRef(null);
  const draftKey = `testQuestionDraft-${continuing ? 'continue' : 'entry'}`;
  const [draft, setDraft] = useState(() => window.localStorage.getItem(draftKey) ?? '');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function saveDraft(event) {
    event.preventDefault();
    window.localStorage.setItem(draftKey, draft.trim());
    setSaved(true);
  }

  return <dialog ref={ref} className="result-dialog" aria-labelledby="result-dialog-title" onClose={onClose}>
    <button className="test-dialog__close" type="button" aria-label="Закрыть" onClick={() => ref.current.close()}><span className="test-dialog__close-art" aria-hidden="true" /></button>
    <header className="result-dialog__notice"><h2 id="result-dialog-title">{headings[kind]}</h2></header>
    {kind === 'rating' && <div className="result-dialog__notice">
      <p>Ваш результат — 36 из 40 баллов.</p>
      <p>Лучше, чем у 75% учеников по этому же курсу.</p>
    </div>}
    {kind === 'question' && <form className="result-dialog__question" onSubmit={saveDraft}>
      <label htmlFor="teacher-question">Ваш вопрос</label>
      <textarea id="teacher-question" rows="4" value={draft} onChange={event => { setDraft(event.target.value); setSaved(false); }} />
      <p>В демоверсии можно сохранить черновик на этом устройстве.</p>
      <Button type="submit" disabled={!draft.trim()}>Сохранить черновик</Button>
      {saved && <p role="status">Черновик сохранён.</p>}
    </form>}
    {kind === 'submitted' && <>
      <div className="result-dialog__notice">
        <p>Преподаватель проверит результаты в течение 48 часов.</p>
        <p>Демонстрационное состояние.</p>
      </div>
      <img className="result-dialog__illustration" src="/assets/test-result-review-illustration.png" width="128" height="98" alt="" />
      <div className="result-dialog__actions">
        <Button as="a" href={passportHref} className="result-dialog__passport" size="m">В паспорт курса</Button>
        <Button as="a" href={homeHref} size="m">Следующая тема</Button>
      </div>
    </>}
  </dialog>;
}
