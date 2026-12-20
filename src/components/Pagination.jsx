import React from 'react';
import '../../design-system/components/pagination.css';

export default function Pagination({ page, pages, onPageChange, className = '', ariaLabel = 'Страницы вопросов' }) {
  const canGoBack = page > 1;
  const canGoForward = page < pages;
  const change = next => { if (onPageChange) onPageChange(next); };
  return <nav className={`ds-pagination${className ? ` ${className}` : ''}`} aria-label={ariaLabel}>
    <button className="ds-pagination__item" type="button" data-variant="icon" data-state={canGoBack ? 'default' : 'disable'} disabled={!canGoBack} aria-label="Предыдущая страница" onClick={() => change(page - 1)}><span className="ds-pagination__chevron ds-pagination__chevron--left" aria-hidden="true" /></button>
    {Array.from({ length: pages }, (_, index) => { const number = index + 1; const current = number === page; return <button className="ds-pagination__item" type="button" data-variant="number" data-state={current ? 'select' : 'default'} aria-current={current ? 'page' : undefined} aria-disabled={!current && !onPageChange ? 'true' : undefined} key={number} onClick={() => change(number)}>{number}</button>; })}
    <button className="ds-pagination__item" type="button" data-variant="icon" data-state={canGoForward ? 'default' : 'disable'} disabled={!canGoForward} aria-disabled={!onPageChange ? 'true' : undefined} aria-label="Следующая страница" onClick={() => change(page + 1)}><span className="ds-pagination__chevron ds-pagination__chevron--right" aria-hidden="true" /></button>
  </nav>;
}
