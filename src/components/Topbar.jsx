import React from 'react';
import { Button } from './DesignSystem';
export default function Topbar({ balance }) {
  return (
    <header className="topbar" aria-label="Верхняя панель">
      <Button className="topbar__catalog" variant="outline" size="xs">
        {"Каталог программ"}
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M12.6667 6 8 10 3.33333 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

        </svg>
      </Button>
      <div className="topbar__right">
        <input className="topbar__search" type="search" placeholder="Поиск" aria-label="Поиск" />
        <div className="topbar__actions">
          <div className="topbar__utility" aria-label="Быстрые действия">
            <button className="topbar__icon-button" type="button" aria-label="Избранное">
              <img src="/assets/a21549819ddbfecc.svg" width="20" height="20" alt="" />
            </button>
            <button className="topbar__icon-button" type="button" aria-label="Уведомления">
              <img src="/assets/7fb09fea141869d6.svg" width="20" height="20" alt="" />
            </button>
            <button className="topbar__icon-button" type="button" aria-label="Сообщения">
              <img src="/assets/ef07de3021a8428f.svg" width="20" height="20" alt="" />
            </button>
          </div>
          <button className="topbar__balance" type="button" aria-label={`Баланс: ${balance} рублей`} onClick={() => window.history.back()}>
            <img src="/assets/ruble-bold.svg" width="20" height="20" alt="" />
            <span>
              {balance}
            </span>
          </button>
        </div>
        <button className="topbar__profile" type="button" aria-label="Профиль">
          <img src="/assets/header-avatar.png" width="28" height="28" alt="" />
        </button>
      </div>
    </header>
  );
}
