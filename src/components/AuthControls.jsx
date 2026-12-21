import React from 'react';

export function AuthLink({ children, ...props }) {
  return <button className="ds-auth-link" type="button" {...props}>{children}</button>;
}

export function AuthCheckbox({ consent, onChange, invalid }) {
  return (
            <label className="ds-auth-checkbox">
              <input className="ds-auth-checkbox__box" type="checkbox" name="consent" required checked={consent} onChange={event => onChange(event.target.checked)} aria-invalid={invalid} />
              <span className="ds-auth-checkbox__text">
                {"Я соглашаюсь с условиями Пользовательского соглашения"}
                <br />
                {"и Политикой обработки персональных данных"}
              </span>
            </label>
  );
}
