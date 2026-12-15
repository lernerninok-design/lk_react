import React from 'react';
import '../../design-system/components/program-button.css';
import { Button, EventChip } from './DesignSystem';
import { useEffect, useRef, useState } from 'react';
import { get, set } from '../storage';

export default function ProgramCard({ item, inert = false }) {
  const passportHref = typeof window !== 'undefined' && window.location.pathname.includes('learning-continue')
    ? '/features/main/course-passport-continue.html'
    : '/features/main/course-passport.html';
  const [favorite, setFavorite] = useState(false);
  const changed = useRef(false);
  useEffect(() => {
    get('favorite:' + item.title).then(value => {
      if (!changed.current) setFavorite(Boolean(value));
    });
  }, [item.title]);
  function toggleFavorite() {
    changed.current = true;
    const next = !favorite;
    setFavorite(next);
    set('favorite:' + item.title, next);
  }
  return (
    <article aria-hidden={inert ? "true" : undefined} inert={inert} className="ds-program-card">
      <div className="ds-program-card__media">
        <img className="ds-program-card__image" src={item.image} alt={item.alt || ""} />
        <div className="ds-program-card__media-actions">
          <span className={"ds-program-card__category" + (item.darkImage ? " ds-program-card__category--solid" : "")}>
            {item.category}
          </span>
          <button className="ds-program-card__favorite" type="button" aria-label={favorite ? "Удалить из избранного" : "Добавить в избранное"} aria-pressed={String(favorite)} onClick={toggleFavorite}>
            <img className="ds-program-card__favorite-icon" src="/assets/468e74038194429a.svg" alt="" />
          </button>
        </div>
      </div>
      <div className="ds-program-card__body">
        <div className="ds-program-card__copy">
          <h3 className="ds-program-card__title">
            {item.title}
          </h3>
          <p className="ds-program-card__description">
            {item.description}
          </p>
        </div>
        <div className="ds-program-card__details">
          <div className="ds-program-card__meta">
            <EventChip icon="/assets/1e3ff35ef6191722.svg">650 ак. ч.</EventChip>
            <EventChip icon="/assets/185a903b4d958f90.svg">5 месяцев</EventChip>
            <EventChip icon="/assets/562d9763dccdf4d3.svg">3 потока</EventChip>
          </div>
          {item.title === 'Психоаналитический подход в клинической практике'
            ? <Button as="a" href={passportHref} className="ds-program-button">Посмотреть программу</Button>
            : <Button className="ds-program-button" disabled title="Паспорт этой программы пока не добавлен">Программа пока недоступна</Button>}
        </div>
      </div>
    </article>
  );
}
