import React from 'react';

import './styles.scss';
import { NavbarItemProps } from './types';

const NavbarItem: React.FC<NavbarItemProps> = ({
  asActions = false,
  children,
}) => {
  return (
    <li className="navigation__item">
      {asActions ? (
        <div className="navigation__actions">{children}</div>
      ) : (
        children
      )}
    </li>
  );
};

export default NavbarItem;
