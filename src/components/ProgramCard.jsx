import React from 'react';
import '../../design-system/components/program-button.css';
import '../../design-system/components/program-card.css';
import { Button, EventChip } from './DesignSystem';
import { useEffect, useRef, useState } from 'react';
import { get, set } from '../storage';
import ProgramCardMediaActions, { ProgramCategoryChip } from './ProgramCardMediaActions';

export default function ProgramCard({ item, inert = false }) {
  const passportHref = typeof window !== 'undefined' && window.location.pathname.includes('learning-continue')
    ? '/features/main/course-passport-continue.html'
    : '/features/main/course-passport.html';
  const [favorite, setFavorite] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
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
  useEffect(() => {
    if (!detailsOpen) return;
    const onKeyDown = event => { if (event.key === 'Escape') setDetailsOpen(false); };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [detailsOpen]);
  return (
    <>
    <article aria-hidden={inert ? "true" : undefined} inert={inert} className="ds-program-card">
      <div className="ds-program-card__media">
        <img className="ds-program-card__image" src={item.image} alt={item.alt || ""} />
        <ProgramCardMediaActions category={item.category} favorite={favorite} onToggle={toggleFavorite} />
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
            : <Button className="ds-program-button" onClick={() => setDetailsOpen(true)}>Посмотреть программу</Button>}
        </div>
      </div>
    </article>
    {detailsOpen && <div className="program-details-layer" onClick={() => setDetailsOpen(false)}>
      <section className="program-details" role="dialog" aria-modal="true" aria-label={item.title} onClick={event => event.stopPropagation()}>
        <button type="button" className="program-details__close" aria-label="Закрыть описание программы" onClick={() => setDetailsOpen(false)}>×</button>
        <img src={item.image} alt={item.alt || ''} />
        <ProgramCategoryChip>{item.category}</ProgramCategoryChip>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
      </section>
    </div>}
    </>
  );
}
