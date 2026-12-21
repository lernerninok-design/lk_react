import React, { useRef } from 'react';
import '../styles/search-field.css';

export default function SearchField({
  value,
  onValueChange,
  onClear,
  variant = 'results',
  clearLabel = 'Очистить запрос',
  restoreFocusOnClear = true,
  ...inputProps
}) {
  const inputRef = useRef(null);

  function clear() {
    onClear();
    if (restoreFocusOnClear) inputRef.current?.focus();
  }

  return <div className="ds-search-field" data-variant={variant}>
    <input
      {...inputProps}
      ref={inputRef}
      className="ds-search-field__input"
      value={value}
      onChange={event => onValueChange(event.target.value)}
    />
    {value && <button className="ds-search-field__clear" type="button" aria-label={clearLabel} onClick={clear}>
      <span className="ds-search-field__clear-icon" aria-hidden="true" />
    </button>}
  </div>;
}
