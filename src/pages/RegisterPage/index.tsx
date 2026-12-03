import React, { FC } from 'react';

import { sendRequest } from 'api';
import { Button, Dialog, Form, Icon, Text } from 'components';
import useInitialFocus from 'hooks/useInitialFocus';
import useForm from 'hooks/useForm';
import { userSchema } from 'utils';
import { RegisterPageProps, User } from './types';
import './styles.scss';

const initialUser: User = {
  email: '',
  username: '',
  password: '',
};

const RegisterPage: FC<RegisterPageProps> = ({
  setRegisterModalIsOpen,
  setLoginModalIsOpen,
  modalId = undefined,
}) => {
  const emailInitialRef = useInitialFocus<HTMLInputElement>();
  const onSubmit = async (values: User) => {
    sendRequest({
      method: 'POST',
      url: '/auth/register',
      data: values,
    });

    setRegisterModalIsOpen(false);
    setLoginModalIsOpen(true);
  };
  const {
    errors,
    handleBlur,
    handleChange,
    handleFocus,
    handleSubmit,
    isSubmitting,
    isFormValid,
    values: user,
  } = useForm<User>(initialUser, userSchema, onSubmit);

  return (
    <div className="register-page">
      {/* Render api response error messages. */}
      {errors.response && errors.response.length > 0 && (
        <div role="alert" className="register-page__error">
          <Dialog content={errors.response} failure />
        </div>
      )}

      <Form onSubmit={handleSubmit}>
        <Text
          modalId={`modal-${modalId}__description`}
          className="form__description"
        >
          Create your account.
        </Text>

        <Form.Group className="form-group" flexDirection="column">
          <Form.Input
            className="form-input"
            error={errors.email}
            inputId="email"
            label="email"
            onFocus={handleFocus}
            onChange={handleChange}
            onBlur={handleBlur}
            ref={emailInitialRef}
            type="email"
            value={user.email}
          />

          <Form.Input
            className="form-input"
            error={errors.username}
            inputId="username"
            label="username"
            onFocus={handleFocus}
            onChange={handleChange}
            onBlur={handleBlur}
            type="text"
            value={user.username}
          />

          <Form.Input
            className="form-input"
            onFocus={handleFocus}
            onChange={handleChange}
            onBlur={handleBlur}
            inputId="password"
            type="password"
            label="password"
            value={user.password}
            error={errors.password}
          />
        </Form.Group>

        <Button
          type="button"
          className="register-page__test-account-button"
          color="transparent"
          onClick={() => {
            setRegisterModalIsOpen(false);
            setLoginModalIsOpen(true);
          }}
        >
          Login using a test account!
        </Button>

        <Button type="submit" disabled={isSubmitting || !isFormValid}>
          {isSubmitting ? (
            <Icon color="white" isLoading size="sm" type="spinner" />
          ) : (
            <Text tag="span">Register</Text>
          )}
        </Button>
      </Form>
    </div>
  );
};

export default RegisterPage;
