import React from 'react';
import { useEffect, useState } from 'react';
import { authenticate, get, set } from '../storage';
import AuthField from '../components/AuthField';
import { AuthCheckbox, AuthLink } from '../components/AuthControls';
import { Button } from '../components/DesignSystem';
import '../styles/index.css';
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [consent, setConsent] = useState(false);
  const [choices, setChoices] = useState(false);
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '', consent: '' });
  useEffect(() => { get('authChoicesReady').then(value => setChoices(Boolean(value))).catch(() => setStatus('Локальный сервер недоступен')); }, []);
  function updateField(name, value) {
    (name === 'email' ? setEmail : setPassword)(value);
    setErrors(current => ({ ...current, [name]: '' }));
  }

  async function submit(event) {
    event.preventDefault();
    const next = {
      email: !email.trim() ? 'Введите логин' : '',
      password: !password ? 'Введите пароль' : '',
      consent: !consent
    };
    setErrors(next);
    const first = Object.keys(next).find(key => next[key]);
    if (first) {
      setStatus('');
      document.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    try {
      await authenticate(email.trim(), password);
      window.sessionStorage.removeItem('notificationsSeen');
      await set('authChoicesReady', true);
      setChoices(true);
    } catch (error) {
      if (error.message === 'invalid_login') {
        setErrors(current => ({ ...current, email: 'Неверный логин' }));
        document.querySelector('[name="email"]')?.focus();
      } else if (error.message === 'invalid_password') {
        setErrors(current => ({ ...current, password: 'Неверный пароль' }));
        document.querySelector('[name="password"]')?.focus();
      } else setStatus('Локальный сервер недоступен');
    }
  }
  return (
    <main className="page">
      <section className="auth-card" aria-label="Вход в личный кабинет">
        <div className="auth-card__intro">
          <div className="logo-space" role="img" aria-label="Логотип университета">
            <img src="/assets/e8a3fbaf5131d8ba.svg" alt="" width="157" height="36" />
          </div>
          <h1>
            {"Добро пожаловать!"}
          </h1>
          <div className="support">
            <strong>
              {"Возникли проблемы?"}
            </strong>
            <p>
              {"Телефон технической поддержки"}
              <br />
              <strong>
                {"8 (800) 707 52 87"}
              </strong>
              {" (многоканальный)"}
            </p>
          </div>
        </div>
        <form className="auth-card__form" id="login-form" noValidate={true} onSubmit={submit} hidden={choices}>
          <AuthField
            name="email"
            label="Логин"
            type="email"
            placeholder="demo@example.com"
            autoComplete="username"
            value={email}
            error={errors.email}
            clearLabel="Очистить логин"
            onValueChange={value => { updateField('email', value); setStatus(''); }}
            onClear={() => updateField('email', '')}
          />
          <div className="password-group">
            <AuthField
              name="password"
              label="Пароль"
              type="password"
              autoComplete="current-password"
              value={password}
              error={errors.password}
              clearLabel="Очистить пароль"
              onValueChange={value => { updateField('password', value); setStatus(''); }}
              onClear={() => updateField('password', '')}
            />
          </div>
          <div className="forgot-wrap">
            <AuthLink id="forgot-password" onClick={() => setStatus("Восстановление пароля пока не подключено")}>
              {"Не помню пароль"}
            </AuthLink>
          </div>
          <div className="consent-wrap">
            <AuthCheckbox consent={consent} invalid={Boolean(errors.consent)} onChange={checked => {
              setConsent(checked);
              setErrors(current => ({ ...current, consent: false }));
              setStatus('');
            }} />
          </div>
          <Button className="ds-auth-button" type="submit">
            {"Войти"}
          </Button>
          <p className="auth-status" id="auth-status" role="status" aria-live="polite">
            {status}
          </p>
        </form>
        <div className="auth-card__choices" id="auth-choices" role="group" aria-label="Выберите путь" hidden={!choices}>
          <Button as="a" className="ds-auth-button" href="/features/main/learning-entry.html" onClick={async event => { event.preventDefault(); const href = event.currentTarget.href; window.sessionStorage.removeItem('notificationsSeen'); window.sessionStorage.setItem('learnerScenario', 'entry'); await set("showLearningOnboarding", true); location.href = href; }}>
            {"Новый пользователь"}
          </Button>
          <Button as="a" className="ds-auth-button" href="/features/main/learning-continue.html" onClick={() => { window.sessionStorage.removeItem('notificationsSeen'); window.sessionStorage.setItem('learnerScenario', 'continue'); }}>
            {"Уже прохожу курс"}
          </Button>
        </div>
      </section>
      <footer className="footer">
        {"АНО \"Национальный исследовательский университет дополнительного образования"}
        <br />
        {"и профессионального обучения имени К.Д. Ушинского\" © 2026"}
      </footer>
    </main>
  );
}
