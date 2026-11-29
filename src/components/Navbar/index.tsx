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
  const classesToAdd = [
    className.trim(),
    'navigation',
    `navigation--${direction}`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav aria-label={ariaLabel} className={classesToAdd}>
      <ul className="navigation__items">{children}</ul>
    </nav>
  );
};

Navbar.Item = NavbarItem;

export default Navbar;
