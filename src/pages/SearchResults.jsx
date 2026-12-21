import React, { useEffect, useState } from 'react';
import Topbar from '../components/Topbar';
import Pagination from '../components/Pagination';
import { Button } from '../components/DesignSystem';
import SearchField from '../components/SearchField';
import { HighlightedText, SearchResultTitle, findPages, materialHref, searchResultsHref, searchScenario } from '../components/SearchContent';
import '../styles/learning-entry.css';
import '../styles/search.css';

export default function SearchResults() {
  const initialQuery = (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('q')?.trim() : '') || '';
  const [query, setQuery] = useState(initialQuery);
  const [submitted, setSubmitted] = useState(initialQuery);
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState('');
  const pageResults = findPages(submitted);
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ q: submitted, limit: '6', offset: String((page - 1) * 6) });
    fetch(`/api/materials?${params}`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Не удалось выполнить поиск'); return response.json(); })
      .then(data => { setResults(data.items); setTotal(data.total); setError(''); })
      .catch(cause => { if (cause.name !== 'AbortError') setError(cause.message); });
    return () => controller.abort();
  }, [submitted, page]);
  const scenario = searchScenario();
  const submit = event => { event.preventDefault(); if (!query.trim()) return; setSubmitted(query.trim()); setPage(1); history.replaceState(null, '', searchResultsHref(query)); };
  return <div className="search-page">
    <a className="search-page__logo" href={`/features/main/learning-${scenario}.html`} aria-label="На главную страницу"><img src="/assets/cab50d245f06b7f3.svg" width="40" height="40" alt="" /></a>
    <Topbar balance={scenario === 'continue' ? 36 : 0} />
    <main className="search-page__shell">
      <section className="search-page__content" aria-label="Результаты поиска">
        <form className="search-page__form" role="search" onSubmit={submit}>
          <SearchField aria-label="Поисковый запрос" value={query} onValueChange={setQuery} onClear={() => setQuery('')} />
          <Button className="search-page__submit" size="m" type="submit">Найти</Button>
        </form>
        <div className="search-page__results">
          <p className="search-page__count">Результаты по запросу ({total + pageResults.length})</p>
          {error && <p role="alert">{error}</p>}
          {!error && !results.length && !pageResults.length && <p>Ничего не найдено.</p>}
          {pageResults.length > 0 && <div className="search-page__list" aria-label="Страницы приложения">{pageResults.map(item => <a href={item.href} className="search-page__result" key={item.href}>
            <SearchResultTitle item={item} query={submitted} />
            <span className="search-page__excerpt"><HighlightedText text={item.excerpt} query={submitted} /></span>
          </a>)}</div>}
          <div className="search-page__list">{results.map(item => <a href={materialHref(item)} className="search-page__result" key={item.id}>
            <SearchResultTitle item={item} query={submitted} />
            <span className="search-page__course"><HighlightedText text={item.program} query={submitted} /></span>
            <span className="search-page__excerpt"><HighlightedText text={item.excerpt || `${item.type} · ${item.topic}`} query={submitted} /></span>
          </a>)}</div>
          {total > 6 && <Pagination page={page} pages={Math.ceil(total / 6)} onPageChange={setPage} className="search-page__pagination" />}
        </div>
      </section>
    </main>
  </div>;
}
