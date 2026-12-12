import React from 'react';

export function AuthLink({ children, ...props }) {
  return <button className="ds-auth-link" type="button" {...props}>{children}</button>;
}

export function EmailField({ email, setEmail, errors, setErrors, setStatus }) {
  return (
          <label className="ds-auth-field" htmlFor="email">
            <span className="ds-auth-field__label">
              {"Логин"}
            </span>
            <div className="ds-auth-field__input">
              <input className="ds-auth-field__control" id="email" name="email" type="email" placeholder="demo@example.com" autoComplete="username" required={true} aria-describedby="email-error" value={email} onChange={e => { setEmail(e.target.value); setErrors(x => ({ ...x, email: "" })); setStatus(""); }} aria-invalid={String(Boolean(errors.email))} data-filled={String(Boolean(email))} />
              <button className="ds-auth-field__clear" id="clear-email" type="button" aria-label="Очистить логин" hidden={!email} onClick={() => { setEmail(""); setErrors(x => ({ ...x, email: "" })); document.getElementById("email").focus(); }}>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />

                </svg>
              </button>
            </div>
            <span className="ds-auth-field__error" id="email-error" hidden={!errors.email}>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g>
                  <path d="M8 11.3333V7.33333M7.99997 5.66667H8.00003M14.6667 8C14.6667 11.6819 11.6819 14.6667 8 14.6667C4.3181 14.6667 1.33333 11.6819 1.33333 8C1.33333 4.3181 4.3181 1.33333 8 1.33333C11.6819 1.33333 14.6667 4.3181 14.6667 8Z" strokeWidth="1.2" strokeLinecap="round" stroke="#EF4444" />

                </g>
              </svg>
              <span className="ds-auth-field__error-text">
                {errors.email}
              </span>
            </span>
          </label>
  );
}

export function PasswordField({ password, setPassword, visible, setVisible, errors, setErrors, setStatus }) {
  return (
          <div className="password-group">
            <label className="ds-auth-field" htmlFor="password">
              <span className="ds-auth-field__label">
                {"Пароль"}
              </span>
            </label>
            <div className="ds-auth-field__password">
              <input className="ds-auth-field__control" id="password" name="password" type={visible ? "text" : "password"} autoComplete="current-password" required={true} aria-describedby="password-error" value={password} onChange={e => { setPassword(e.target.value); setErrors(x => ({ ...x, password: "" })); setStatus(""); }} aria-invalid={String(Boolean(errors.password))} data-filled={String(Boolean(password))} />
              <button className="ds-auth-field__clear" id="clear-password" type="button" aria-label="Очистить пароль" hidden={!password} onClick={() => { setPassword(""); setErrors(x => ({ ...x, password: "" })); document.getElementById("password").focus(); }}>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />

                </svg>
              </button>
              <button className="ds-auth-field__eye" id="toggle-password" type="button" aria-label={visible ? "Скрыть пароль" : "Показать пароль"} aria-pressed={String(visible)} onClick={() => setVisible(!visible)}>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M1 10s3.2-7 9-7 9 7 9 7-3.2 7-9 7-9-7-9-7Z" stroke="currentColor" />
<circle cx="10" cy="10" r="2.5" stroke="currentColor" />


                </svg>
              </button>
            </div>
            <p className="ds-auth-field__error" id="password-error" hidden={!errors.password}>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g>
                  <path d="M8 11.3333V7.33333M7.99997 5.66667H8.00003M14.6667 8C14.6667 11.6819 11.6819 14.6667 8 14.6667C4.3181 14.6667 1.33333 11.6819 1.33333 8C1.33333 4.3181 4.3181 1.33333 8 1.33333C11.6819 1.33333 14.6667 4.3181 14.6667 8Z" strokeWidth="1.2" strokeLinecap="round" stroke="#EF4444" />

                </g>
              </svg>
              <span className="ds-auth-field__error-text">
                {errors.password}
              </span>
            </p>
          </div>
  );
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
