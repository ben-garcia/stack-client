import { FC, ReactNode } from 'react';

import NavbarItem from './NavbarItem';

export interface NavbarProps {
  ariaLabel?: string;
  className?: string;
  children: ReactNode[] | ReactNode;
  direction?: string;
  primary?: boolean;
}

/** Structure that describes the components of a Navbar */
export interface NavbarComponent extends FC<NavbarProps> {
  Item: typeof NavbarItem;
}
