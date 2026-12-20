import React, { useLayoutEffect, useRef } from 'react';
import '../styles/filter-control.css';

export default function FilterSelect({ label, placeholder = label, options, value, onChange }) {
  const selectedLabel = options.find(option => option.value === value)?.label ?? value;
  const control = useRef(null);
  const restoreFocus = useRef(false);

  useLayoutEffect(() => {
    if (restoreFocus.current) {
      control.current.focus();
      restoreFocus.current = false;
    }
  }, [value]);

  function changeValue(event, nextValue) {
    restoreFocus.current = document.activeElement === event.currentTarget;
    onChange(nextValue);
  }

  return value ? (
    <button ref={control} type="button" className="filter-control filter-control--selected" aria-label={`Сбросить фильтр «${label}»: ${selectedLabel}`} onClick={event => changeValue(event, '')}>
      {selectedLabel}<span className="filter-control__close" aria-hidden="true" />
    </button>
  ) : (
    <select ref={control} className="filter-control" aria-label={label} value="" onChange={event => changeValue(event, event.target.value)}>
      <option value="">{placeholder}</option>
      {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  );
}
