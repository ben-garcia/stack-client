import React, { forwardRef } from 'react';

import { Dialog, Text } from 'components';
import { FormInputProps } from './types';
import './styles.scss';

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      label,
      type,
      inputId,
      className = '',
      error = [],
      onBlur,
      onChange,
      onFocus,
      value = '',
      required = true,
    },
    ref
  ) => {
    const errorId = `${inputId}__error-message`;
    const hasError = Array.isArray(error) ? error.length > 0 : error !== '';
    const classesToAdd = ['form__field', className?.trim()]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={classesToAdd}>
        <label className="form__label" htmlFor={inputId}>
          {label}
          {required ? (
            <Text ariaHidden className="form__message" tag="span" size="xm">
              {' (Required)'}
            </Text>
          ) : (
            <Text ariaHidden className="form__message" tag="span" size="xm">
              {' (Optional)'}
            </Text>
          )}
        </label>
        <input
          aria-describedby={hasError ? errorId : undefined}
          aria-invalid={hasError}
          className="form__input"
          id={inputId}
          onBlur={onBlur}
          onChange={onChange}
          onFocus={onFocus}
          name={inputId}
          ref={ref}
          type={type}
          value={value}
        />
        {hasError && (
          <div aria-live="polite" aria-atomic="true" id={errorId}>
            <Dialog failure className="form__field--error" content={error} />
          </div>
        )}
      </div>
    );
  }
);

export default FormInput;
