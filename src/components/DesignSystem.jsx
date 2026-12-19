import React from 'react';
import '../../design-system/tokens.css';
import '../../design-system/components/button.css';
import '../../design-system/components/backdrop.css';
import '../../design-system/components/tooltip.css';
import tooltipArrowDown from '../../design-system/assets/tooltip/arrow-down.svg';
import tooltipArrowLeft from '../../design-system/assets/tooltip/arrow-left.svg';
import tooltipArrowRight from '../../design-system/assets/tooltip/arrow-right.svg';
import tooltipArrowUp from '../../design-system/assets/tooltip/arrow-up.svg';

// React counterparts of the existing design-system button, chip and bonus markup.
export function Button({ as: Element = 'button', size = 's', variant = 'filled', className = '', children, ...props }) {
  return <Element className={`ds-button${className ? ` ${className}` : ''}`} data-size={size} data-style={variant} {...(Element === 'button' ? { type: 'button' } : {})} {...props}>{children}</Element>;
}

export function Backdrop({ className = '', ...props }) {
  return <div className={`ds-backdrop${className ? ` ${className}` : ''}`} aria-hidden="true" {...props} />;
}

export function EventChip({ icon, children }) {
  return <span className="ds-event-chip"><img className="ds-event-chip__icon" src={icon} width="16" height="16" alt="" />{children}</span>;
}

const tooltipArrows = { down: tooltipArrowDown, left: tooltipArrowLeft, right: tooltipArrowRight, up: tooltipArrowUp };

export function Tooltip({ id, text, direction = 'down', className = '', children }) {
  const placement = tooltipArrows[direction] ? direction : 'down';
  const arrow = <img className="ds-tooltip__arrow" src={tooltipArrows[placement]} width="12" height="6" alt="" />;
  return <span className={`ds-tooltip-wrap${className ? ` ${className}` : ''}`}>{children}<span className="ds-tooltip" data-direction={placement} id={id} role="tooltip">{(placement === 'up' || placement === 'left') && arrow}<span className="ds-tooltip__body">{text}</span>{(placement === 'down' || placement === 'right') && arrow}</span></span>;
}

export function Bonus({ icon, title, action, chevron }) {
  return <li className="ds-bonus"><img className="ds-bonus__icon" src={icon} alt="" width="82" height="82" /><div className="ds-bonus__details"><h3 className="ds-bonus__title">{title}</h3><button className="ds-bonus__action" type="button">{action}<img className="ds-bonus__chevron" src={chevron} alt="" width="20" height="20" /></button></div></li>;
}
