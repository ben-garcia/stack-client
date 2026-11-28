import { ReactNode } from 'react';

export interface NavbarItemProps {
  asActions?: boolean; // Indicates navigation actions
  children: ReactNode[] | ReactNode;
}
