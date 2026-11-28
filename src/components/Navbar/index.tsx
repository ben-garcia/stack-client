import React from 'react';

import NavbarItem from './NavbarItem';
import { NavbarComponent } from './types';
import './styles.scss';

/**
 * Navbar is a navigation.
 * @see NavbarItem
 */
const Navbar: NavbarComponent = ({
  ariaLabel = undefined,
  className = '',
  direction = 'row',
  children,
}) => {
  let directionToRender: string = 'row';

  if (direction === 'column') {
    directionToRender = 'column';
  }

  return (
    <nav
      aria-label={ariaLabel}
      className={`navigation navigation--${directionToRender} ${className}`}
    >
      <ul className="navigation__items">{children}</ul>
    </nav>
  );
};

Navbar.Item = NavbarItem;

export default Navbar;
