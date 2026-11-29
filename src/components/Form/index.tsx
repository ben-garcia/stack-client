import React from 'react';

import FormCheckbox from './FormCheckbox';
import FormGroup from './FormGroup';
import FormInput from './FormInput';
import { FormComponent } from './types';
import './styles.scss';

/**
 * A Form is comprised of input fields.
 * @see FormGroup
 * @see FormInput
 */
const Form: FormComponent = ({ children, onSubmit, className = '' }) => {
  const classesToAdd = [className?.trim(), 'form'].filter(Boolean).join(' ');

  return (
    <form noValidate onSubmit={onSubmit} className={classesToAdd}>
      {children}
    </form>
  );
};

Form.Checkbox = FormCheckbox;
Form.Group = FormGroup;
Form.Input = FormInput;

export default Form;
