import React from 'react';
import { useState } from 'react';
export default function Sidebar({ collapsed, setCollapsed, initialNav }) {
  const [selected, setSelected] = useState(initialNav);
  const [open, setOpen] = useState(true);
  function choose(nav) {
    if (nav === 'learning') { if (collapsed) setCollapsed(false); setOpen(collapsed || !open); }
    else if (!['current','completed','certificates'].includes(nav)) setOpen(false);
    setSelected(nav);
  }
  return (
    <aside className="ds-sidebar" aria-label="Боковое меню" data-sidebar-state={collapsed ? "collapsed" : "expanded"}>
      <div className="ds-sidebar__upper">
        <div className="ds-sidebar__brand">
          <img className="ds-sidebar__logo ds-sidebar__logo--full" src="/assets/4dd404db214c01d6.svg" alt="Национальный исследовательский институт дополнительного образования и профессионального обучения" />
          <img className="ds-sidebar__logo ds-sidebar__logo--icon" src="/assets/cab50d245f06b7f3.svg" alt="Национальный исследовательский институт" />
          <button className="ds-sidebar__collapse-btn" type="button" aria-label={collapsed ? "Развернуть боковое меню" : "Свернуть боковое меню"} aria-expanded={String(!collapsed)} onClick={() => { setCollapsed(!collapsed); if (!collapsed) setOpen(false); }}>
            <img src="/assets/f883d3c32551f61c.svg" alt="" />
          </button>
        </div>
        <nav className="ds-sidebar__groups" aria-label="Разделы кабинета">
          <div className="ds-sidebar__group ds-sidebar__group--learning">
            <button className="ds-sidebar__item ds-sidebar__item--learning" type="button" data-nav="learning" data-selected={String(selected === "learning")} aria-label="Мое обучение" aria-expanded={String(open)} aria-controls="sidebar-learning-submenu" onClick={() => choose("learning")} aria-current={selected === "learning" ? "page" : undefined}>
              <img className="ds-sidebar__icon" src={selected === "learning" ? "/assets/bfaa518118924214.svg" : "/assets/4823777bbec65077.svg"} data-default-src="/assets/4823777bbec65077.svg" data-active-src="/assets/bfaa518118924214.svg" alt="" />
              <span className="ds-sidebar__label">
                {"Мое обучение"}
              </span>
              <img className="ds-sidebar__chevron" src={open ? "/assets/2349901bbbe7b24d.svg" : "/assets/fdcb1b074bc8d1e6.svg"} data-collapsed-src="/assets/fdcb1b074bc8d1e6.svg" data-expanded-src="/assets/2349901bbbe7b24d.svg" alt="" />
            </button>
            <div className="ds-sidebar__submenu" id="sidebar-learning-submenu" hidden={!open}>
              <button className="ds-sidebar__item ds-sidebar__subitem" type="button" data-nav="current" aria-label="Прохожу сейчас" data-selected={String(selected === "current")} onClick={() => choose("current")} aria-current={selected === "current" ? "page" : undefined}>
                <span className="ds-sidebar__label">
                  {"Прохожу сейчас"}
                </span>
              </button>
              <button className="ds-sidebar__item ds-sidebar__subitem" type="button" data-nav="completed" data-selected={String(selected === "completed")} aria-current={selected === "completed" ? "page" : undefined} aria-label="Завершенные курсы" onClick={() => choose("completed")}>
                <span className="ds-sidebar__label">
                  {"Завершенные курсы"}
                </span>
              </button>
              <button className="ds-sidebar__item ds-sidebar__subitem" type="button" data-nav="certificates" aria-label="Мои сертификаты" data-selected={String(selected === "certificates")} onClick={() => choose("certificates")} aria-current={selected === "certificates" ? "page" : undefined}>
                <span className="ds-sidebar__label">
                  {"Мои сертификаты"}
                </span>
              </button>
            </div>
            <button className="ds-sidebar__item" type="button" data-nav="performance" aria-label="Успеваемость" data-selected={String(selected === "performance")} onClick={() => choose("performance")} aria-current={selected === "performance" ? "page" : undefined}>
              <img className="ds-sidebar__icon" src={selected === "performance" ? "/assets/e2fd04910f66ffff.svg" : "/assets/3fe14496a1bbd198.svg"} data-default-src="/assets/3fe14496a1bbd198.svg" data-active-src="/assets/e2fd04910f66ffff.svg" alt="" />
              <span className="ds-sidebar__label">
                {"Успеваемость"}
              </span>
            </button>
          </div>
          <div className="ds-sidebar__group">
            <button className="ds-sidebar__item" type="button" data-nav="calendar" aria-label="Календарь" data-selected={String(selected === "calendar")} onClick={() => choose("calendar")} aria-current={selected === "calendar" ? "page" : undefined}>
              <img className="ds-sidebar__icon" src={selected === "calendar" ? "/assets/a16fc6c3a72d202b.svg" : "/assets/185a903b4d958f90.svg"} data-default-src="/assets/185a903b4d958f90.svg" data-active-src="/assets/a16fc6c3a72d202b.svg" alt="" />
              <span className="ds-sidebar__label">
                {"Календарь"}
              </span>
            </button>
            <button className="ds-sidebar__item" type="button" data-nav="consultations" aria-label="Консультации" data-selected={String(selected === "consultations")} onClick={() => choose("consultations")} aria-current={selected === "consultations" ? "page" : undefined}>
              <img className="ds-sidebar__icon" src={selected === "consultations" ? "/assets/9b80bb2cc4411943.svg" : "/assets/0c0afda3eec11bf1.svg"} data-default-src="/assets/0c0afda3eec11bf1.svg" data-active-src="/assets/9b80bb2cc4411943.svg" alt="" />
              <span className="ds-sidebar__label">
                {"Консультации"}
              </span>
            </button>
          </div>
          <div className="ds-sidebar__group">
            <button className="ds-sidebar__item" type="button" data-nav="bookmarks" aria-label="Закладки" data-selected={String(selected === "bookmarks")} onClick={() => choose("bookmarks")} aria-current={selected === "bookmarks" ? "page" : undefined}>
              <img className="ds-sidebar__icon" src={selected === "bookmarks" ? "/assets/1a979bc84c6cae71.svg" : "/assets/53fc7fdeee2e0f44.svg"} data-default-src="/assets/53fc7fdeee2e0f44.svg" data-active-src="/assets/1a979bc84c6cae71.svg" alt="" />
              <span className="ds-sidebar__label">
                {"Закладки"}
              </span>
            </button>
            <button className="ds-sidebar__item" type="button" data-nav="news" aria-label="Новости" data-selected={String(selected === "news")} onClick={() => choose("news")} aria-current={selected === "news" ? "page" : undefined}>
              <img className="ds-sidebar__icon" src={selected === "news" ? "/assets/b3a16e3c9744d71d.svg" : "/assets/5c040cff6cd89131.svg"} data-default-src="/assets/5c040cff6cd89131.svg" data-active-src="/assets/b3a16e3c9744d71d.svg" alt="" />
              <span className="ds-sidebar__label">
                {"Новости"}
              </span>
            </button>
            <button className="ds-sidebar__item ds-sidebar__item--library" type="button" data-nav="library" aria-label="Библиотека" data-selected={String(selected === "library")} onClick={() => choose("library")} aria-current={selected === "library" ? "page" : undefined}>
              <img className="ds-sidebar__icon" src={selected === "library" ? "/assets/b3f71f10ea322b4a.svg" : "/assets/ea93f52f748834d5.svg"} data-default-src="/assets/ea93f52f748834d5.svg" data-active-src="/assets/b3f71f10ea322b4a.svg" alt="" />
              <span className="ds-sidebar__label">
                {"Библиотека"}
              </span>
            </button>
            <button className="ds-sidebar__item" type="button" data-nav="chat" aria-label="Чат слушателей" data-selected={String(selected === "chat")} onClick={() => choose("chat")} aria-current={selected === "chat" ? "page" : undefined}>
              <img className="ds-sidebar__icon" src={selected === "chat" ? "/assets/2ba925583b4fc746.svg" : "/assets/1e0e8c754d2c0698.svg"} data-default-src="/assets/1e0e8c754d2c0698.svg" data-active-src="/assets/2ba925583b4fc746.svg" alt="" />
              <span className="ds-sidebar__label">
                {"Чат слушателей"}
              </span>
            </button>
          </div>
        </nav>
      </div>
      <div className="ds-sidebar__lower">
        <button className="ds-sidebar__promo" type="button" data-nav="mobile" aria-label="Мобильное приложение" data-selected={String(selected === "mobile")} onClick={() => choose("mobile")} aria-current={selected === "mobile" ? "page" : undefined}>
          <span className="ds-sidebar__promo-label">
            {"Мобильное"}
            <br />
            {"приложение"}
          </span>
          <img className="ds-sidebar__phone" src="/assets/029d2dcd5cb4fd93.png" alt="" />
          <img className="ds-sidebar__smartphone" src="/assets/ce51c41d15329eff.svg" alt="" />
        </button>
        <button className="ds-sidebar__item ds-sidebar__support" type="button" data-nav="support" aria-label="Служба поддержки" data-selected={String(selected === "support")} onClick={() => choose("support")} aria-current={selected === "support" ? "page" : undefined}>
          <img className="ds-sidebar__icon" src={selected === "support" ? "/assets/1193fbc880fd5336.svg" : "/assets/99c9b48bc840c552.svg"} data-default-src="/assets/99c9b48bc840c552.svg" data-active-src="/assets/1193fbc880fd5336.svg" alt="" />
          <span className="ds-sidebar__label">
            {"Служба поддержки"}
          </span>
        </button>
      </div>
    </aside>
  );
}
