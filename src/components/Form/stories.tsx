import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { Button, Form } from 'components';
import { FormProps } from './types';

export default {
  component: Form,
  title: 'components/Form',
} as Meta<typeof Form>;

const Template: StoryFn<FormProps> = () => (
  <div style={{ width: '50vw', margin: '0 auto' }}>
    <Form>
      <Form.Group>
        <Form.Input type="text" inputId="full-name" label="Full Name" />
        <Form.Input type="email" inputId="email" label="Email" />
        <Form.Input type="password" inputId="password" label="Password" />
        <Form.Checkbox inputId="public" label="Make Public" />
      </Form.Group>
      <Button type="submit">Submit</Button>
    </Form>
  </div>
);

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: [] },
  },
};
