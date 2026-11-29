import React from 'react';

import { ImageProps } from './types';
import './styles.scss';

const Image: React.FC<ImageProps> = ({
  src,
  alt,
  size = 'md',
  className = '',
}) => {
  const classesToAdd = [className.trim(), 'image', `image--${size}`]
    .filter(Boolean)
    .join(' ');
  return <img src={src} alt={alt} className={classesToAdd} />;
};

export default Image;
