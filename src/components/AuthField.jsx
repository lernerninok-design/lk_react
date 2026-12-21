import React, { useRef, useState } from 'react';
import errorIcon from '../../design-system/assets/field-error-info.svg';

export default function AuthField({
  name,
  label,
  type,
  value,
  placeholder,
  autoComplete,
  error,
  clearLabel,
  onValueChange,
  onClear,
}) {
  const inputRef = useRef(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = type === 'password';
  const errorId = `${name}-error`;

  function clear() {
    onClear();
    inputRef.current?.focus();
  }

  return <div className="ds-auth-field">
    <label className="ds-auth-field__label" htmlFor={name}>{label}</label>
    <div className={isPassword ? 'ds-auth-field__password' : 'ds-auth-field__input'}>
      <input
        ref={inputRef}
        className="ds-auth-field__control"
        id={name}
        name={name}
        type={isPassword && passwordVisible ? 'text' : type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        data-filled={Boolean(value)}
        value={value}
        onChange={event => onValueChange(event.target.value)}
      />
      <button
        className="ds-auth-field__clear"
        id={`clear-${name}`}
        type="button"
        aria-label={clearLabel}
        hidden={!value}
        onClick={clear}
      >
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      {isPassword && <button
        className="ds-auth-field__eye"
        id="toggle-password"
        type="button"
        aria-label={passwordVisible ? 'Скрыть пароль' : 'Показать пароль'}
        aria-pressed={passwordVisible}
        onClick={() => setPasswordVisible(visible => !visible)}
      >
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M1 10s3.2-7 9-7 9 7 9 7-3.2 7-9 7-9-7-9-7Z" stroke="currentColor" />
          <circle cx="10" cy="10" r="2.5" stroke="currentColor" />
        </svg>
      </button>}
    </div>
    <p className="ds-auth-field__error" id={errorId} hidden={!error}>
      <img src={errorIcon} width="12" height="12" alt="" />
      <span className="ds-auth-field__error-text">{error}</span>
    </p>
  </div>;
}
