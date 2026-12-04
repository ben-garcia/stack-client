import * as yup from 'yup';

// RegisterPage
const userEmailSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .email('Email must be a valid email address.')
  .required('Email is a required field.');

const userUsernameSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .min(6, 'Username must be at least 6 characters long.')
  .required('Username is a required field.');

const userPasswordSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .min(6, 'Password must be at least 6 characters long.')
  .required('Password is a required field.');

export const userSchema = {
  email: userEmailSchema,
  username: userUsernameSchema,
  password: userPasswordSchema,
};

// CreateWorkspaceForm
const workspaceNameSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .min(4, 'Name must be at least 4 characters long.')
  .required('Name is a required field.');

export const workspaceSchema = {
  name: workspaceNameSchema,
};

// CreateChannelForm
const channelNameSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .min(4, 'Name must be at least 4 characters long.')
  .required('Name is a required field.');

const channelDescriptionSchema: yup.StringSchema<string> = yup
  .string()
  .trim()
  .required('Description is a required field.');

export const channelSchema = {
  description: channelDescriptionSchema,
  name: channelNameSchema,
};
