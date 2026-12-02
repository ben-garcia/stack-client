import React, {
  ChangeEvent,
  FC,
  FocusEvent,
  FormEvent,
  useRef,
  useState,
} from 'react';

import { sendRequest } from 'api';
import { Button, Dialog, Form, Icon, Text } from 'components';
import useInitialFocus from 'hooks/useInitialFocus';
import { emailSchema, usernameSchema, passwordSchema } from './utils';
import { RegisterPageProps, User, UserErrors } from './types';
import './styles.scss';

type FieldName = 'email' | 'username' | 'password';
type FieldBooleanMap = Record<FieldName, boolean>;
type SchemaType =
  | typeof emailSchema
  | typeof usernameSchema
  | typeof passwordSchema;
type FieldSchemaMap = Record<FieldName, SchemaType>;

const emptyErrors: UserErrors = {
  email: [],
  username: [],
  password: [],
  response: [],
};

// Track that each field has been focused.
// when true, validation is triggered on input change.
const initialFieldMap: FieldBooleanMap = {
  email: false,
  username: false,
  password: false,
};

const allFieldMap: FieldBooleanMap = {
  email: true,
  username: true,
  password: true,
};

// Map field to it's validation schema
const fieldSchemaMap: FieldSchemaMap = {
  email: emailSchema,
  username: usernameSchema,
  password: passwordSchema,
};

const RegisterPage: FC<RegisterPageProps> = ({
  setRegisterModalIsOpen,
  setLoginModalIsOpen,
  modalId = undefined,
}) => {
  const [user, setUser] = useState<User>({
    email: '',
    username: '',
    password: '',
  });
  const [errors, setErrors] = useState<UserErrors>(emptyErrors);
  const [focusedFields, setFocusedFields] = useState<FieldBooleanMap>(
    initialFieldMap
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailInitialRef = useInitialFocus<HTMLInputElement>();

  // Tracks whether each field has already had its first focus event.
  const initialFocusSeenRef = useRef<FieldBooleanMap>({ ...initialFieldMap });

  const isFieldName = (name: string): name is FieldName =>
    name === 'email' || name === 'username' || name === 'password';

  const validateField = async (
    field: FieldName,
    value: string
  ): Promise<string[]> => {
    try {
      await fieldSchemaMap[field].validate(value, { abortEarly: false });
      setErrors(prev => ({
        ...prev,
        [field]: [],
      }));
      return [];
    } catch (err) {
      const fieldErrors: string[] = Array.isArray((err as any)?.errors)
        ? (err as any).errors
        : ['Invalid value'];
      setErrors(prev => ({
        ...prev,
        [field]: fieldErrors,
      }));
      return fieldErrors;
    }
  };

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    const field = e.target.name;
    if (!isFieldName(field)) return;

    if (!initialFocusSeenRef.current[field]) {
      // Field has been focused.
      initialFocusSeenRef.current[field] = true;
      return;
    }

    setFocusedFields(prev => ({
      ...prev,
      [field]: true,
    }));
  };

  const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name;
    const newValue = e.target.value;
    if (!isFieldName(field)) return;

    setUser(prev => ({
      ...prev,
      [field]: newValue,
    }));

    if (errors.response.length > 0) {
      setErrors(prev => ({
        ...prev,
        response: [],
      }));
    }

    if (focusedFields[field]) {
      // validated ONLY if field has previously been focused.
      await validateField(field, newValue);
    }
  };

  const handleBlur = async (e: FocusEvent<HTMLInputElement>) => {
    const field = e.target.name;
    if (!isFieldName(field)) return;

    // await validateField(field, user[field]);
    await validateField(field, e.target.value);
  };

  const isFormValid =
    emailSchema.isValidSync(user.email) &&
    usernameSchema.isValidSync(user.username) &&
    passwordSchema.isValidSync(user.password);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // prevent page relaad

    if (isSubmitting) return; // prevent simultaneous submitting

    // reset state
    initialFocusSeenRef.current = { ...allFieldMap };
    setFocusedFields(allFieldMap);
    setErrors(prev => ({
      ...prev,
      response: [],
    }));
    setIsSubmitting(true);

    const [emailErrs, usernameErrs, passwordErrs] = await Promise.all([
      validateField('email', user.email),
      validateField('username', user.username),
      validateField('password', user.password),
    ]);

    if (
      emailErrs.length > 0 ||
      usernameErrs.length > 0 ||
      passwordErrs.length > 0
    ) {
      setIsSubmitting(false);
      return;
    }

    try {
      await sendRequest({
        method: 'POST',
        url: '/auth/register',
        data: { ...user },
      });

      setIsSubmitting(false);
      setRegisterModalIsOpen(false);
      setLoginModalIsOpen(true);
    } catch (err) {
      // eslint-disable-next-line
      console.log('handleSubmit error: ', { err });

      const apiError = (err as any)?.response?.data?.error;
      // eslint-disable-next-line
      const responseErrors = Array.isArray(apiError)
        ? apiError
        : typeof apiError === 'string'
        ? [apiError]
        : [(err as Error)?.message || 'Registration failed. Please try again.'];

      setErrors(prev => ({
        ...prev,
        response: responseErrors,
      }));
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-page">
      {/* Render api response error messages. */}
      {errors.response.length > 0 && (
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
            error={errors.email}
            className="form-input"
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
