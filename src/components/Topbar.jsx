import React, { useEffect, useRef, useState } from 'react';
import { HighlightedText, SearchResultTitle, findPages, searchResultsHref } from './SearchContent';
import NotificationDrawer from './NotificationDrawer';
import CatalogButton from './CatalogButton';
import headerHeart from '../../design-system/assets/header/heart.svg';
import headerBell from '../../design-system/assets/header/bell.svg';

export default function Topbar({ balance }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [hasBadge, setHasBadge] = useState(() => typeof window === 'undefined' || window.sessionStorage.getItem('notificationsSeen') !== 'true');
  const searchRef = useRef(null);
  const notificationsRef = useRef(null);
  useEffect(() => {
    const closeOutside = event => {
      if (!searchRef.current?.contains(event.target)) setOpen(false);
      if (!notificationsRef.current?.contains(event.target)) setNotificationsOpen(false);
    };
    const closeOnEscape = event => { if (event.key === 'Escape') setNotificationsOpen(false); };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => { document.removeEventListener('pointerdown', closeOutside); document.removeEventListener('keydown', closeOnEscape); };
  }, []);
  useEffect(() => {
    if (!query.trim()) { setSuggestions([]); return; }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/materials?q=${encodeURIComponent(query.trim())}&limit=5`, { signal: controller.signal })
        .then(response => response.ok ? response.json() : Promise.reject())
        .then(data => setSuggestions(data.items))
        .catch(() => { if (!controller.signal.aborted) setSuggestions([]); });
    }, 180);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query]);
  const showSuggestions = open && query.trim().length > 0;
  const pageSuggestions = findPages(query).slice(0, 3);
  const continuing = typeof window !== 'undefined' && (window.sessionStorage.getItem('learnerScenario') === 'continue' || window.location.pathname.includes('-continue'));
  const submit = event => { event.preventDefault(); if (query.trim()) window.location.href = searchResultsHref(query); };
  const toggleNotifications = () => {
    setNotificationsOpen(value => !value);
    setHasBadge(false);
    window.sessionStorage.setItem('notificationsSeen', 'true');
  };
  return (
    <header className="topbar" aria-label="Верхняя панель">
      <CatalogButton />
      <div className="topbar__right">
        <div className="topbar__search-wrap" ref={searchRef}>
          <form onSubmit={submit} role="search">
            <input className="topbar__search" type="search" placeholder="Поиск" aria-label="Поиск по сервису" aria-controls="global-search-suggestions" aria-expanded={showSuggestions} autoComplete="off" value={query} onChange={event => { setQuery(event.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }} />
            {query && <button className="topbar__search-clear" type="button" aria-label="Очистить поиск" onClick={() => { setQuery(''); setSuggestions([]); setOpen(false); searchRef.current?.querySelector('input')?.focus(); }}><span className="search-page__clear-icon" aria-hidden="true" /></button>}
          </form>
          {showSuggestions && <div className="search-suggestions" id="global-search-suggestions" role="region" aria-label="Подсказки поиска">
            <div className="search-suggestions__items">
              {pageSuggestions.map(page => <a className="search-suggestions__item" href={searchResultsHref(page.title)} key={page.href}>
                <SearchResultTitle item={page} query={query} />
                <span className="search-suggestions__excerpt"><HighlightedText text={page.excerpt} query={query} /></span>
              </a>)}
              {suggestions.map(item => <a className="search-suggestions__item" href={searchResultsHref(item.title.length <= 200 ? item.title : query)} key={item.id}>
                <SearchResultTitle item={item} query={query} />
                <span className="search-suggestions__excerpt"><HighlightedText text={item.excerpt || item.program} query={query} /></span>
              </a>)}
            </div>
            <div className="search-suggestions__footer"><a className="search-suggestions__all" href={searchResultsHref(query)}>Все результаты
              <span className="search-suggestions__all-chevron" aria-hidden="true" />
            </a></div>
          </div>}
        </div>
        <div className="topbar__actions">
          <div className="topbar__utility" aria-label="Быстрые действия">
            <button className="topbar__icon-button" type="button" aria-label="Избранное"><img src={headerHeart} width="20" height="20" alt="" /></button>
            <div className="topbar__notifications" ref={notificationsRef}>
              <button className="topbar__icon-button" type="button" aria-label="Уведомления" aria-controls="notifications-popover" aria-expanded={notificationsOpen} onClick={toggleNotifications}><img src={headerBell} width="20" height="20" alt="" />{hasBadge && <span className="topbar__notification-badge" aria-label="Есть новые уведомления" />}</button>
              {notificationsOpen && <NotificationDrawer continuing={continuing} onClose={() => setNotificationsOpen(false)} />}
            </div>
            <button className="topbar__icon-button" type="button" aria-label="Сообщения"><img src="/assets/ef07de3021a8428f.svg" width="20" height="20" alt="" /></button>
          </div>
          <button className="topbar__balance" type="button" aria-label={`Баланс: ${balance} рублей`} onClick={() => window.history.back()}><img src="/assets/ruble-bold.svg" width="20" height="20" alt="" /><span>{balance}</span></button>
        </div>
        <button className="topbar__profile" type="button" aria-label="Профиль"><img src="/assets/header-avatar.png" width="28" height="28" alt="" /></button>
      </div>
    </header>
  );
}
