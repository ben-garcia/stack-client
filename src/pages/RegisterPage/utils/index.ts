import * as yup from 'yup';

const emailSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .email('Email must be a valid email address.')
  .required('Email is a required field.');

const usernameSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .min(6, 'Username must be at least 6 characters long.')
  .required('Username is a required field.');

const passwordSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .min(6, 'Password must be at least 6 characters long.')
  .required('Password is a required field.');

const userSchema = {
  email: emailSchema,
  username: usernameSchema,
  password: passwordSchema,
};

export default userSchema;
