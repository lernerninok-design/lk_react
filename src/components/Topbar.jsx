import React, { useEffect, useRef, useState } from 'react';
import { Button } from './DesignSystem';
import { HighlightedText, SearchResultTitle, materialHref, searchResultsHref } from './SearchContent';

export default function Topbar({ balance }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const searchRef = useRef(null);
  useEffect(() => {
    const closeOutside = event => { if (!searchRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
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
  const submit = event => { event.preventDefault(); if (query.trim()) window.location.href = searchResultsHref(query); };
  return (
    <header className="topbar" aria-label="Верхняя панель">
      <Button as="a" href="/features/main/library.html#library-recommendations-title" className="topbar__catalog" variant="outline" size="xs">
        Каталог программ
        <span className="topbar__catalog-chevron" aria-hidden="true" />
      </Button>
      <div className="topbar__right">
        <div className="topbar__search-wrap" ref={searchRef}>
          <form onSubmit={submit} role="search">
            <input className="topbar__search" type="search" placeholder="Поиск" aria-label="Поиск по сервису" aria-controls="global-search-suggestions" aria-expanded={showSuggestions} autoComplete="off" value={query} onChange={event => { setQuery(event.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }} />
          </form>
          {showSuggestions && <div className="search-suggestions" id="global-search-suggestions" role="region" aria-label="Подсказки поиска">
            <div className="search-suggestions__items">
              {suggestions.map(item => <a className="search-suggestions__item" href={materialHref(item)} key={item.id}>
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
            <button className="topbar__icon-button" type="button" aria-label="Избранное"><img src="/assets/a21549819ddbfecc.svg" width="20" height="20" alt="" /></button>
            <button className="topbar__icon-button" type="button" aria-label="Уведомления"><img src="/assets/7fb09fea141869d6.svg" width="20" height="20" alt="" /></button>
            <button className="topbar__icon-button" type="button" aria-label="Сообщения"><img src="/assets/ef07de3021a8428f.svg" width="20" height="20" alt="" /></button>
          </div>
          <button className="topbar__balance" type="button" aria-label={`Баланс: ${balance} рублей`} onClick={() => window.history.back()}><img src="/assets/ruble-bold.svg" width="20" height="20" alt="" /><span>{balance}</span></button>
        </div>
        <button className="topbar__profile" type="button" aria-label="Профиль"><img src="/assets/header-avatar.png" width="28" height="28" alt="" /></button>
      </div>
    </header>
  );
}
