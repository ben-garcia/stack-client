import React, { FC } from 'react';

import { IconProps } from './types';
import './styles.scss';

const Icon: FC<IconProps> = ({
  color = 'black',
  className = '',
  isLoading = false,
  size = 'md',
  type,
}) => {
  const classesToAdd = [
    className.trim(),
    'icon',
    `icon--${type}`,
    `icon--${color}`,
    `icon--${size}`,
    `${isLoading ? 'icon--loading' : ''}`,
  ]
    .filter(Boolean)
    .join(' ');

  return <i aria-hidden="true" className={classesToAdd} />;
};

export default Icon;
