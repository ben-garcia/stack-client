import React, { ReactNode } from 'react';

import { DialogProps } from './types';
import { Header, Text } from '..';
import './styles.scss';

const Dialog: React.FC<DialogProps> = ({
  header = '',
  content,
  success = false,
  failure = false,
  className = '',
}) => {
  const classesToAdd = [
    className.trim(),
    'dialog',
    `${success && !failure ? 'dialog--success' : ''}`,
    `${failure && !success ? 'dialog--failure' : ''}`,
  ]
    .filter(Boolean)
    .join(' ');
  let contentToRender: ReactNode;

  // check if content being passed in an array
  if (Array.isArray(content)) {
    contentToRender = (
      <ul className="dialog__items">
        {content.map(error => (
          <li key={error}>
            <Text tag="div" className="dialog-list__item">
              {error}
            </Text>
          </li>
        ))}
      </ul>
    );
  } else {
    contentToRender = (
      <Text className="dialog__content">{content !== '' && content}</Text>
    );
  }

  return (
    <div className={classesToAdd}>
      {header.trim() !== '' && (
        <Header as="h2" heading={header} className="dialog__header" />
      )}
      {contentToRender}
    </div>
  );
};

export default Dialog;
