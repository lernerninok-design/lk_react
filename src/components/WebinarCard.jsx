import React from 'react';
import { Button, EventChip } from './DesignSystem';
export default function WebinarCard({ item, inert = false }) {
  return (
    <article aria-hidden={inert ? "true" : undefined} inert={inert} className="ds-webinar-card">
      <div className="ds-webinar-card__content">
        <div className="ds-webinar-card__tags">
          <EventChip icon="/assets/9a7508dec14c7b02.svg">вебинар</EventChip>
          <EventChip icon="/assets/185a903b4d958f90.svg">25 апреля, сегодня</EventChip>
        </div>
        <div className="ds-webinar-card__copy">
          <h3 className="ds-webinar-card__title">
            {item.title}
          </h3>
          <p className="ds-webinar-card__description">
            {item.description}
          </p>
        </div>
        <Button className="ds-event-button" variant="ghost">Записаться</Button>
      </div>
      <img className="ds-webinar-card__image" alt={item.alt || ""} width="192" height="235" src={item.image} />
    </article>
  );
}
