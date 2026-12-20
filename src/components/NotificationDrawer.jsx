import React, { useState } from 'react';
import closeIcon from '../../design-system/assets/notifications/close.svg';

const sampleNotifications = [
  { id: 1, title: 'Новости о курсе', detail: 'Изменение названия курса по психологии', date: '10 сентября', tone: 'accent' },
  { id: 2, title: 'Тест не пройден', detail: 'Результат 10 из 40', date: '10 сентября', tone: 'error', action: 'Разобрать ошибки', href: '/features/main/test-result-failed.html', continuingOnly: true, important: true },
  { id: 3, title: 'Новости о курсе', detail: 'Изменение названия курса по психологии', date: '10 сентября', tone: 'accent' },
  { id: 4, title: 'Новости о курсе', detail: 'Изменение названия курса по психологии', date: '10 сентября', action: 'Смотреть подробнее', read: true },
  { id: 5, title: 'Новости о курсе', detail: 'Изменение названия курса по психологии', date: '10 сентября', read: true },
  { id: 6, title: 'Новости о курсе', detail: 'Изменение названия курса по психологии', date: '10 сентября', read: true },
  { id: 7, title: 'Материалы курса', detail: 'Доступна новая лекция по психоанализу', date: '09 сентября', read: true },
  { id: 8, title: 'Напоминание о занятии', detail: 'Вебинар начнётся завтра в 18:00', date: '08 сентября', read: true },
  { id: 9, title: 'Новости о курсе', detail: 'Опубликованы материалы к следующей теме', date: '07 сентября', read: true },
];
const sampleTotals = { all: 65, important: 10 };

function BellIcon() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M6.25 15.8333C6.79586 17.2898 8.26872 18.3333 10 18.3333c1.7313 0 3.2042-1.0435 3.75-2.5m1.8743-7.742V7.5041c0-3.2239-2.5181-5.8374-5.6243-5.8374S4.3757 4.2802 4.3757 7.5041v.5872c0 .7047-.201 1.3935-.5775 1.9799l-.9229 1.4367c-.843 1.3123-.1994 3.0962 1.2667 3.5112 3.8353 1.0856 7.8807 1.0856 11.716 0 1.4662-.415 2.1097-2.1989 1.2667-3.5112l-.9229-1.4367c-.3766-.5864-.5775-1.2752-.5775-1.9799Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function NotificationItem({ item, read, onMarkRead }) {
  return <li className="notification-drawer__item" data-type={read ? 'read' : 'new'} data-tone={item.tone || 'default'} data-button={Boolean(item.action)}>
    <span className="notification-drawer__icon"><BellIcon />{!read && <span className="notification-drawer__dot" />}</span>
    <div className="notification-drawer__item-content">
      <div className="notification-drawer__item-top">
        <div className="notification-drawer__item-copy"><strong>{item.title}</strong><span>{item.detail}</span></div>
        <div className="notification-drawer__item-side"><time>{item.date}</time><button type="button" className="notification-drawer__more" aria-label={`Отметить как прочитанное: ${item.title}`} onClick={onMarkRead}>···</button></div>
      </div>
      {item.href ? <a className="notification-drawer__item-action" data-tone={item.tone} href={item.href}>{item.action}</a>
        : item.action && <span className="notification-drawer__item-action" data-tone={item.tone || 'default'}>{item.action}</span>}
    </div>
  </li>;
}

export default function NotificationDrawer({ onClose, continuing }) {
  const [tab, setTab] = useState('all');
  const [readIds, setReadIds] = useState(() => new Set(sampleNotifications.filter(item => item.read).map(item => item.id)));
  const available = sampleNotifications.filter(item => !item.continuingOnly || continuing);
  const visible = tab === 'important' ? available.filter(item => item.important) : available;
  const markRead = id => setReadIds(current => new Set([...current, id]));
  return <section className="notification-drawer" id="notifications-popover" role="dialog" aria-label="Уведомления" data-layer="notification drawer">
    <button className="notification-drawer__close" type="button" aria-label="Закрыть уведомления" onClick={onClose}><img src={closeIcon} width="24" height="24" alt="" /></button>
    <h2>Уведомления</h2>
    <div className="notification-drawer__footer">
      <div className="notification-drawer__tabs" aria-label="Категории уведомлений">
        <button type="button" className={tab === 'all' ? 'is-active' : ''} aria-pressed={tab === 'all'} onClick={() => setTab('all')}>Все ({sampleTotals.all})</button>
        <button type="button" className={tab === 'important' ? 'is-active' : ''} aria-pressed={tab === 'important'} onClick={() => setTab('important')}>Важное ({sampleTotals.important})</button>
      </div>
      <button className="notification-drawer__read-all" type="button" onClick={() => setReadIds(new Set(available.map(item => item.id)))}>Прочитать все</button>
    </div>
    <ul className="notification-drawer__list">{visible.map(item => <NotificationItem key={item.id} item={item} read={readIds.has(item.id)} onMarkRead={() => markRead(item.id)} />)}{visible.length === 0 && <li className="notification-drawer__empty">Важных уведомлений нет</li>}</ul>
  </section>;
}
