import { ReactNode } from 'react';

export interface TextProps {
  ariaLabel?: string;
  ariaHidden?: boolean;
  children: ReactNode;
  className?: string;
  modalId?: string;
  size?: 'xm' | 'sm' | 'md' | 'lg' | 'xlg';
  tag?: 'p' | 'span' | 'div';
  textPosition?: 'left' | 'center' | 'right';
}
