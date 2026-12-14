import React, { useRef, useState } from 'react';
import Topbar from '../components/Topbar';
import Pagination from '../components/Pagination';
import { HighlightedText, SearchResultTitle, searchItems, searchResultHref } from '../components/SearchContent';
import '../styles/learning-entry.css';
import '../styles/search.css';

export default function SearchResults() {
  const initialQuery = (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('q')?.trim() : '') || 'психология';
  const [query, setQuery] = useState(initialQuery);
  const [submitted, setSubmitted] = useState(initialQuery);
  const [page, setPage] = useState(1);
  const inputRef = useRef(null);
  const submit = event => { event.preventDefault(); if (!query.trim()) return; setSubmitted(query.trim()); setPage(1); history.replaceState(null, '', `?q=${encodeURIComponent(query.trim())}`); };
  return <div className="search-page">
    <a className="search-page__logo" href="/features/main/learning-entry.html" aria-label="На главную страницу"><img src="/assets/cab50d245f06b7f3.svg" width="40" height="40" alt="" /></a>
    <Topbar balance={0} />
    <main className="search-page__shell">
      <section className="search-page__content" aria-label="Результаты поиска">
        <form className="search-page__form" role="search" onSubmit={submit}>
          <div className="search-page__field"><input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} aria-label="Поисковый запрос" />{query && <button type="button" aria-label="Очистить запрос" onClick={() => { setQuery(''); inputRef.current?.focus(); }}><span className="search-page__clear-icon" aria-hidden="true" /></button>}</div>
          <button className="search-page__submit" type="submit">Найти</button>
        </form>
        <div className="search-page__results">
          <p className="search-page__count">Результаты по запросу (35)</p>
          <div className="search-page__list">{Array.from({ length: 6 }, (_, index) => searchItems[(page - 1 + index) % searchItems.length]).map((item, index) => <a href={searchResultHref} className="search-page__result" key={`${page}-${index}`}>
            <SearchResultTitle item={item} query={submitted} />
            <span className="search-page__course"><HighlightedText text={item.course} query={submitted} /></span>
            <span className="search-page__excerpt"><HighlightedText text={item.excerpt} query={submitted} /></span>
          </a>)}</div>
          <Pagination page={page} pages={4} onPageChange={setPage} className="search-page__pagination" />
        </div>
      </section>
    </main>
  </div>;
}
