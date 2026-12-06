import { Meta, StoryFn } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import React from 'react';

import { Button } from 'components';
import { ButtonProps } from './types';

export default {
  args: { disabled: false, color: 'primary' },
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    color: {
      control: 'radio',
      options: ['primary', 'transparent'],
    },
  },
  component: Button,
  title: 'components/Button',
} as Meta<typeof Button>;

const Template: StoryFn<ButtonProps> = args => (
  <Button onClick={action('click')} {...args}>
    Button
  </Button>
);

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: ['color', 'disabled'] },
  },
};
