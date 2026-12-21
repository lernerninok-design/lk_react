import React from 'react';

export function AuthLink({ children, ...props }) {
  return <button className="ds-auth-link" type="button" {...props}>{children}</button>;
}

export function AuthCheckbox({ consent, setConsent, errors, setStatus }) {
  return (
            <label className="ds-auth-checkbox">
              <input className="ds-auth-checkbox__box" type="checkbox" name="consent" required={true} checked={consent} onChange={e => { setConsent(e.target.checked); setStatus(""); }} aria-invalid={String(Boolean(errors.consent))} />
              <span className="ds-auth-checkbox__text">
                {"Я соглашаюсь с условиями Пользовательского соглашения"}
                <br />
                {"и Политикой обработки персональных данных"}
              </span>
            </label>
  );
}
