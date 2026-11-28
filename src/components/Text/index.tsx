import React, { FC } from 'react';

import { TextProps } from './types';
import './styles.scss';

const Text: FC<TextProps> = ({
  ariaLabel = undefined,
  children,
  className = '',
  modalId = undefined,
  size = 'md',
  tag = 'p',
  textPosition = undefined,
}) => {
  let classesToAdd: string = 'text';

  if (className.trim() !== '') {
    classesToAdd += ` ${className}`;
  }

  if (size === 'md') {
    classesToAdd += ' text--md';
  } else {
    classesToAdd += ` text--${size}`;
  }

  if (textPosition !== undefined) {
    classesToAdd += ` text--${textPosition}`;
  }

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
      id={modalId}
      className={classesToAdd}
    >
      {children}
    </ElementToRender>
  );
};

export default Text;
