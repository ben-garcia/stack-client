import React from 'react';

import { ListItemProps } from './types';
import './styles.scss';

const ListItem: React.FC<ListItemProps> = ({
  active = false,
  ariaLabel = undefined,
  ariaSelected = undefined,
  children,
  className = '',
  hover = true,
  role = undefined,
}) => {
  const classesToAdd = [
    className.trim(),
    `${active ? 'list__item--active' : ''}`,
    'list__item',
    `${hover ? 'list__item--hoverable' : ''}`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li
      aria-label={ariaLabel}
      aria-selected={ariaSelected}
      className={classesToAdd}
      role={role}
    >
      {children}
    </li>
  );
};

export default ListItem;
