import React from 'react';
import programHeart from '../../design-system/assets/programs/heart.svg';

export function ProgramCategoryChip({ children }) {
  return <span className="ds-program-card__category" data-size="xs" data-style="fill">{children}</span>;
}

export function ProgramFavoriteButton({ favorite, onToggle }) {
  return <button className="ds-program-card__favorite" type="button" data-size="xs" data-style="filled" aria-label={favorite ? 'Удалить из избранного' : 'Добавить в избранное'} aria-pressed={favorite} onClick={onToggle}>
    <img className="ds-program-card__favorite-icon" src={programHeart} alt="" />
  </button>;
}

export default function ProgramCardMediaActions({ category, favorite, onToggle }) {
  return <div className="ds-program-card__media-actions">
    <ProgramCategoryChip>{category}</ProgramCategoryChip>
    <ProgramFavoriteButton favorite={favorite} onToggle={onToggle} />
  </div>;
}
