import React, { useEffect, useMemo, useState } from 'react';
import Topbar from '../components/Topbar';
import Sidebar from '../components/Sidebar';
import ProgramCard from '../components/ProgramCard';
import Pagination from '../components/Pagination';
import { libraryMaterials, libraryRecommendations } from '../data/library-materials';
import morePrograms from '../data/learning-continue-programs.json';
import '../styles/learning-entry.css';
import '../styles/library.css';

const types = ['Вебинар', 'Лекция', 'Чек-лист', 'Презентация'];
const tone = { 'Вебинар': 'blue', 'Лекция': 'yellow', 'Чек-лист': 'cyan', 'Презентация': 'purple' };
const typeIcon = { 'Вебинар': 'material-webinar.svg', 'Лекция': 'material-lecture.svg', 'Чек-лист': 'material-checklist.svg', 'Презентация': 'material-presentation.svg' };
const sourceIcon = { 'Из каталога': 'source-catalog.svg', 'Бесплатно': 'source-free.svg', 'Из моего курса': 'source-my-course.svg' };

function MarkerDot() { return <span className="library-marker-dot" aria-hidden="true"><img src="/assets/library/material/marker-dot-xs.svg" alt="" /></span>; }

function MaterialChip({ item, source = false }) {
  const icon = source ? `/assets/library/material/${sourceIcon[item.source]}` : `/assets/course-passport/${typeIcon[item.type]}`;
  return <span className={`library-chip library-chip--${tone[item.type]}`}>
    <span className="library-chip__icon" style={{ '--library-chip-icon': `url("${icon}")` }} aria-hidden="true" />
    {source ? item.source : item.type}
  </span>;
}

function LibraryMaterialImage({ item, saved, onSave }) {
  const isHalf = item.cover === 'checklist';
  const isArtworkImage = Boolean(item.cover);
  const image = item.cover === 'salt' || item.cover === 'petroglyph' || item.cover === 'church'
    ? `/assets/library/material/${item.cover}-clean.png`
    : `/assets/library/material/${item.cover}.png`;
  return <div className={`library-material__cover library-material__cover--${item.cover || 'none'}`}>
    {isArtworkImage && <img className={`library-material__image${isHalf ? ' library-material__image--half' : ''}`} src={image} alt="" />}
    {!item.available && isArtworkImage && <span className="library-material__paid"><img src="/assets/library/material/lock.svg" alt="" />Платно</span>}
    <button type="button" className={`library-material__bookmark${isHalf || !item.cover ? ' library-material__bookmark--light' : ''}`} aria-label={saved ? 'Убрать из закладок' : 'Добавить в закладки'} aria-pressed={saved} onClick={() => onSave(item.id)}><img src={isHalf || !item.cover ? '/assets/library/material/bookmark-blue.svg' : isArtworkImage ? '/assets/library/material/bookmark-white.svg' : '/assets/lesson/bookmark-16.svg'} alt="" /></button>
  </div>;
}

function MaterialCard({ item, saved, onSave }) {
  return <article className="library-material">
    <div className="library-material__copy">
      <p className="library-material__path">{item.program}<MarkerDot />{item.module}<MarkerDot />{item.topic}</p>
      <h3>{item.title}</h3>
      <div className="library-material__meta">
        <MaterialChip item={item} />
        <MaterialChip item={item} source />
        <MarkerDot /><span className="library-material__detail">{item.length}</span>
        <MarkerDot /><span className="library-material__detail">Преподаватель {item.teacher}</span>
      </div>
    </div>
    <LibraryMaterialImage item={item} saved={saved} onSave={onSave} />
  </article>;
}

export default function Library() {
  const initialQuery = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('q')?.trim() || '' : '';
  const [collapsed, setCollapsed] = useState(false);
  const [input, setInput] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [type, setType] = useState('');
  const [teacher, setTeacher] = useState('');
  const [program, setProgram] = useState('');
  const [sortDesc, setSortDesc] = useState(false);
  const [page, setPage] = useState(1);
  const [saved, setSaved] = useState([]);
  const [showAllPrograms, setShowAllPrograms] = useState(false);
  const [materials, setMaterials] = useState(libraryMaterials);
  const [loadError, setLoadError] = useState('');
  useEffect(() => {
    if (window.location.hash === '#library-recommendations-title') {
      document.getElementById('library-recommendations-title')?.scrollIntoView();
    }
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/materials?limit=100', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Не удалось загрузить материалы'); return response.json(); })
      .then(data => { setMaterials(data.items); setLoadError(''); })
      .catch(error => { if (error.name !== 'AbortError') setLoadError(error.message); });
    return () => controller.abort();
  }, []);
  const teachers = [...new Set(materials.map(item => item.teacher).filter(Boolean))];
  const programs = [...new Set(materials.map(item => item.program).filter(Boolean))];
  const results = useMemo(() => {
    const q = query.toLocaleLowerCase('ru');
    let rows = materials.filter(item => {
      const searchable = `${item.title} ${item.program} ${item.keywords || ''}`.toLocaleLowerCase('ru');
      return (!q || searchable.includes(q)) && (!availableOnly || item.available) && (!type || item.type === type) && (!teacher || item.teacher === teacher) && (!program || item.program === program);
    });
    if (sortDesc) rows = [...rows].reverse();
    return rows;
  }, [materials, query, availableOnly, type, teacher, program, sortDesc]);
  const pageCount = Math.max(1, Math.ceil(results.length / 4));
  const visible = results.slice((page - 1) * 4, page * 4);
  function submit(event) { event.preventDefault(); setQuery(input.trim()); setPage(1); }
  function reset() { setInput(''); setQuery(''); setAvailableOnly(false); setType(''); setTeacher(''); setProgram(''); setSortDesc(false); setPage(1); }
  function toggleSaved(id) { setSaved(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]); }
  return <div className={`canvas library-canvas${collapsed ? ' sidebar-collapsed' : ''}`}>
    <Topbar balance={36} />
    <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} initialNav="library" />
    <main className="main-shell library-main">
      <header className="library-heading"><h1>Библиотека</h1><p>Материалы ваших курсов, бесплатные лекции и программы института</p></header>
      <form className="library-search" role="search" onSubmit={submit}>
        <div className="library-search__main"><div className="library-search__field"><input value={input} onChange={event => setInput(event.target.value)} aria-label="Поиск по учебным материалам" placeholder="Поиск по теме, материалу или программе" />{input && <button type="button" aria-label="Очистить запрос" onClick={() => {setInput('');setQuery('');setPage(1);}}><img src="/assets/lesson/test-close-24.svg" alt="" /></button>}</div><button className="library-search__submit" type="submit">Найти</button></div>
        <label className="library-switch"><input type="checkbox" checked={availableOnly} onChange={event => {setAvailableOnly(event.target.checked);setPage(1);}} /><span className="library-switch__track" aria-hidden="true" /><span>Только доступные мне</span></label>
      </form>
      <div className="library-filters" aria-label="Фильтры материалов">
        <div className="library-filters__primary"><button type="button" className={`library-filter${!type ? ' is-active' : ''}`} onClick={() => {setType('');setPage(1);}}>Все материалы</button>{type ? <button type="button" className="library-filter library-filter--selected" aria-label={`Сбросить фильтр ${type}`} onClick={() => {setType('');setPage(1);}}>{type === 'Вебинар' ? 'Вебинары' : type}<img src="/assets/lesson/test-close-24.svg" alt="" /></button> : <select className="library-filter" aria-label="Тип материала" value={type} onChange={event => {setType(event.target.value);setPage(1);}}><option value="">Тип материала</option>{types.map(value => <option key={value} value={value}>{value === 'Вебинар' ? 'Вебинары' : value}</option>)}</select>}<select className="library-filter" aria-label="Преподаватель" value={teacher} onChange={event => {setTeacher(event.target.value);setPage(1);}}><option value="">Преподаватель</option>{teachers.map(value => <option key={value}>{value}</option>)}</select><select className="library-filter" aria-label="Программа" value={program} onChange={event => {setProgram(event.target.value);setPage(1);}}><option value="">Программа</option>{programs.map(value => <option key={value}>{value}</option>)}</select></div>
        <div className="library-filters__actions"><button type="button" className="library-clear" data-active={Boolean(query || input || availableOnly || type || teacher || program || sortDesc)} onClick={reset}>Очистить все</button><button type="button" className="library-sort" aria-label={sortDesc ? 'Обычный порядок' : 'Обратный порядок'} aria-pressed={sortDesc} onClick={() => {setSortDesc(!sortDesc);setPage(1);}}><img src="/assets/library/material/sort-20.svg" alt="" /></button></div>
      </div>
      <section className="library-results" aria-label="Учебные материалы">
        {loadError && <p role="alert">{loadError}. Показаны локальные данные.</p>}
        {query && <h2 className="library-results__count">Результаты поиска ({results.length})</h2>}
        {visible.length ? visible.map(item => <MaterialCard key={item.id} item={item} saved={saved.includes(item.id)} onSave={toggleSaved} />) : <p className="library-results__empty">Материалы не найдены. Измените запрос или фильтры.</p>}
        {!query && results.length > 4 && <Pagination page={page} pages={pageCount} onPageChange={setPage} className="library-pages" ariaLabel="Страницы материалов" />}
      </section>
      <section className={`recommendations-section library-recommendations${query ? ' library-recommendations--searched' : ''}`} aria-labelledby="library-recommendations-title"><div className="recommendations-section__heading"><h2 className="recommendations-section__title" id="library-recommendations-title">{query ? 'Возможно, вы искали эти программы' : 'Рекомендации специально для вас'}</h2><button className="recommendations-section__all" type="button" onClick={() => setShowAllPrograms(!showAllPrograms)}>{showAllPrograms ? 'свернуть' : 'смотреть все'}</button></div><div className={`recommendations-section__cards${showAllPrograms ? ' library-recommendations__all' : ''}`}>{[...libraryRecommendations, ...(showAllPrograms ? morePrograms : [])].map((item, index) => <ProgramCard key={index} item={item} />)}</div></section>
    </main>
    <footer className="footer"><p className="footer__copyright">АНО «Национальный исследовательский университет дополнительного образования и профессионального обучения имени К.Д. Ушинского» © 2026</p></footer>
  </div>;
}
