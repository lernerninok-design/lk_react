import React, { useId } from 'react';
import bell from '../../design-system/assets/header/bell.svg';
import '../styles/notification-button.css';

export default function NotificationButton({ hasBadge, expanded, onClick }) {
  const badgeDescription = useId();

  return <button
    className="ds-notification-button"
    type="button"
    aria-label="Уведомления"
    aria-controls="notifications-popover"
    aria-expanded={expanded}
    aria-describedby={hasBadge ? badgeDescription : undefined}
    onClick={onClick}
  >
    <img src={bell} width="20" height="20" alt="" />
    {hasBadge && <>
      <span className="ds-notification-button__badge" aria-hidden="true" />
      <span id={badgeDescription} hidden>Есть новые уведомления</span>
    </>}
  </button>;
}
