import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const initialNotifications = [
  { id: 1, unread: true },
  { id: 2, unread: true, error: true, action: 'Разобрать ошибки', important: true },
  { id: 3, unread: true },
  { id: 4, unread: false, action: 'Смотреть подробнее' },
  { id: 5, unread: false },
  { id: 6, unread: false },
  ...Array.from({ length: 59 }, (_, index) => ({ id: index + 7, unread: false, important: index < 9 })),
];

export default function NotificationDrawer({ onClose }) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState('all');
  const drawerRef = useRef(null);
  const listRef = useRef(null);
  const dragRef = useRef(null);
  const [scrollMetrics, setScrollMetrics] = useState({ top: 0, height: 500, total: 500 });
  const measureScroll = () => {
    const list = listRef.current;
    if (list) setScrollMetrics({ top: list.scrollTop, height: list.clientHeight, total: list.scrollHeight });
  };
  useLayoutEffect(measureScroll, [filter]);
  useEffect(() => {
    const onKeyDown = event => { if (event.key === 'Escape') onClose(); };
    const onPointerDown = event => {
      if (drawerRef.current && !drawerRef.current.contains(event.target) && !event.target.closest('.topbar__notification-button')) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => { document.removeEventListener('keydown', onKeyDown); document.removeEventListener('pointerdown', onPointerDown); };
  }, [onClose]);
  const thumbHeight = Math.max(80, scrollMetrics.height * scrollMetrics.height / scrollMetrics.total);
  const scrollRange = Math.max(0, scrollMetrics.total - scrollMetrics.height);
  const thumbRange = Math.max(0, scrollMetrics.height - thumbHeight);
  const thumbTop = scrollRange ? scrollMetrics.top / scrollRange * thumbRange : 0;
  const moveThumb = (event, offset) => {
    const track = event.currentTarget.getBoundingClientRect();
    const position = Math.max(0, Math.min(thumbRange, event.clientY - track.top - offset));
    if (listRef.current) listRef.current.scrollTop = thumbRange ? position / thumbRange * scrollRange : 0;
  };
  const onTrackDown = event => {
    event.preventDefault();
    const thumb = event.target.closest('.notification-drawer__thumb');
    dragRef.current = thumb ? event.clientY - thumb.getBoundingClientRect().top : thumbHeight / 2;
    event.currentTarget.setPointerCapture(event.pointerId);
    moveThumb(event, dragRef.current);
  };
  const shown = filter === 'important' ? notifications.filter(item => item.important) : notifications;
  const markRead = id => setNotifications(items => items.map(item => item.id === id ? { ...item, unread: false } : item));
  return createPortal(<section className="notification-drawer" id="notification-drawer" ref={drawerRef} aria-labelledby="notification-drawer-title">
    <div className="notification-drawer__heading">
      <h2 id="notification-drawer-title">Уведомления</h2>
      <button className="notification-drawer__close" type="button" aria-label="Закрыть уведомления" onClick={onClose}><span aria-hidden="true" /></button>
    </div>
    <div className="notification-drawer__toolbar">
      <div className="notification-drawer__filters" aria-label="Фильтр уведомлений">
        <button type="button" className={filter === 'all' ? 'is-active' : ''} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>Все (65)</button>
        <button type="button" className={filter === 'important' ? 'is-active' : ''} aria-pressed={filter === 'important'} onClick={() => setFilter('important')}>Важное (10)</button>
      </div>
      <button className="notification-drawer__read-all" type="button" onClick={() => setNotifications(items => items.map(item => ({ ...item, unread: false })))}>Прочитать все</button>
    </div>
    <div className="notification-drawer__list" ref={listRef} onScroll={measureScroll} tabIndex={0} aria-label="Список уведомлений">
      {shown.map(item => <article key={item.id} className={'notification-item' + (item.unread ? ' notification-item--new' : '') + (item.error ? ' notification-item--error' : '')}>
        <span className="notification-item__icon" aria-hidden="true">{item.error ? <span className="notification-item__error-bell" /> : <img src={item.unread ? "/assets/notification-bell-new.svg" : "/assets/notification-bell-read.svg"} width="20" height="20" alt="" />}{item.unread && <span className="notification-item__dot" />}</span>
        <div className="notification-item__body">
          <div className="notification-item__line"><h3>{item.error ? 'Тест не пройден' : 'Новости о курсе'}</h3><time>10 сентября</time></div>
          <p>{item.error ? 'Результат 10 из 40' : 'Изменение названия курса по психологии'}</p>
          {item.action && <button className={'notification-item__action' + (item.error ? ' notification-item__action--error' : item.unread ? ' notification-item__action--accent' : '')} type="button" onClick={() => item.error ? window.location.assign('/features/main/test-result-failed.html') : markRead(item.id)}>{item.action}</button>}
        </div>
        <button className="notification-item__more" type="button" aria-label="Отметить уведомление прочитанным" onClick={() => markRead(item.id)}><img src="/assets/notification-menu-dots.svg" width="16" height="16" alt="" /></button>
      </article>)}
    </div>
    <div className="notification-drawer__scrollbar" onPointerDown={onTrackDown} onPointerMove={event => { if (dragRef.current !== null) moveThumb(event, dragRef.current); }} onPointerUp={event => { dragRef.current = null; event.currentTarget.releasePointerCapture(event.pointerId); }} aria-hidden="true"><span className="notification-drawer__thumb" style={{ height: thumbHeight, transform: `translateY(${thumbTop}px)` }} /></div>
  </section>, document.body);
}
