import React, { FC } from 'react';
import { useHistory } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Dispatch } from 'redux';

import { sendRequest } from 'api';
import { Button, Dialog, Form, Icon, Text } from 'components';
import useInitialFocus from 'hooks/useInitialFocus';
import useForm from 'hooks/useForm';
import { userSchema } from 'utils';
import { userLoggedIn } from 'store/user';
import { requestUserWorkspaces } from 'store/workspaces';
import { LoginPageProps, User } from './types';
import './styles.scss';

const initialUser: User = {
  email: '',
  password: '',
};

const partialUserSchema = {
  email: userSchema.email,
  password: userSchema.password,
};

const LoginPage: FC<LoginPageProps> = ({
  setRegisterModalIsOpen,
  setLoginModalIsOpen,
  modalId = undefined,
}) => {
  const dispatch: Dispatch = useDispatch();
  const emailInitialRef = useInitialFocus<HTMLInputElement>();
  const history = useHistory();

  const onSubmit = async (values: User) => {
    const {
      data: { user },
    } = await sendRequest({
      method: 'POST',
      url: '/auth/login',
      data: values,
    });

    // save user to localStorage
    localStorage.setItem('user', JSON.stringify(user));

    // dispatch the action to update the user.isLoggedIn
    dispatch(userLoggedIn(user));

    // dispatch the action to get user's workspaces
    dispatch(requestUserWorkspaces());

    // when a successfull response from the server
    // redirect to dashboard
    history.replace('/dashboard');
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
  } = useForm<User>(initialUser, partialUserSchema, onSubmit);
  return (
    <div className="login-page">
      {/* Render api response error messages. */}
      {errors.response && errors.response.length > 0 && (
        <div role="alert" className="login-page__error">
          <Dialog content={errors.response} failure />
        </div>
      )}

      <Form onSubmit={handleSubmit}>
        <Text
          modalId={`modal-${modalId}__description`}
          className="form__description"
        >
          Enter your email and password.
        </Text>

        <Form.Group className="form-group" flexDirection="column">
          <Form.Input
            className="form-input"
            error={errors.email}
            inputId="email"
            label="email"
            onBlur={handleBlur}
            onChange={handleChange}
            onFocus={handleFocus}
            ref={emailInitialRef}
            type="email"
            value={user.email}
          />

          <Form.Input
            className="form-input"
            error={errors.password}
            inputId="password"
            label="password"
            onFocus={handleFocus}
            onChange={handleChange}
            onBlur={handleBlur}
            type="password"
            value={user.password}
          />
        </Form.Group>

        <Button
          className="login-page__need-account-button"
          color="transparent"
          onClick={() => {
            setLoginModalIsOpen(false);
            setRegisterModalIsOpen(true);
          }}
          type="button"
        >
          Dont have an account yet?
        </Button>

        <div className="login-page__testing-accounts">
          <div className="stackguest">
            <Text>Test Account 1</Text>
            <Text size="sm">email: stackguest@stack.com</Text>
            <Text size="sm">password: stackguest</Text>
          </div>

          <div className="stacktestuser">
            <Text>Test Account 2</Text>
            <Text size="sm">email: stacktestuser@stack.com</Text>
            <Text size="sm">password: stacktestuser</Text>
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting || !isFormValid}>
          {isSubmitting ? (
            <Icon color="white" isLoading size="sm" type="spinner" />
          ) : (
            <Text>Log In</Text>
          )}
        </Button>
      </Form>
    </div>
  );
};

export default LoginPage;
