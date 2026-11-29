import React, { FC } from 'react';

import { FormGroupProps } from './types';
import './styles.scss';

/**
 * FromGroup displays a collection of related input fields.
 */
const FormGroup: FC<FormGroupProps> = ({
  children,
  className = '',
  flexDirection = 'row',
}) => {
  const classesToAdd = [
    'form__group',
    className?.trim(),
    `form__group--${flexDirection}`,
  ]
    .filter(name => name !== '' && !name.includes('undefined'))
    .join(' ');

  return <fieldset className={classesToAdd}>{children}</fieldset>;
};

export default FormGroup;
