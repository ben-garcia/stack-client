import React, { FC } from 'react';

import { TextProps } from './types';
import './styles.scss';

const Text: FC<TextProps> = ({
  ariaLabel = undefined,
  ariaHidden = undefined,
  children,
  className = '',
  modalId = undefined,
  size = 'md',
  tag = 'p',
  textPosition = undefined,
}) => {
  const classesToAdd = [
    className.trim(),
    'text',
    `text--${size}`,
    `${textPosition ? `text--${textPosition}` : ''}`,
  ]
    .filter(Boolean)
    .join(' ');

  let ElementToRender: TextProps['tag'];

  if (tag === 'span') {
    ElementToRender = 'span';
  } else if (tag === 'div') {
    ElementToRender = 'div';
  } else {
    ElementToRender = 'p';
  }

  return (
    <ElementToRender
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      id={modalId}
      className={classesToAdd}
    >
      {children}
    </ElementToRender>
  );
};

export default Text;
