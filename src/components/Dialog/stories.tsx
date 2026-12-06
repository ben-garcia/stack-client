import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { Dialog } from 'components';
import { DialogProps } from './types';

export default {
  args: {
    content: [],
    failure: false,
    success: false,
  },
  argTypes: {
    content: {
      control: 'object',
    },
    failure: {
      control: 'boolean',
    },
    suceess: {
      control: 'boolean',
    },
  },
  component: Dialog,
  title: 'components/Dialog',
} as Meta<typeof Dialog>;

const Template: StoryFn<DialogProps> = args => <Dialog {...args} />;

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: ['content', 'failure', 'success'] },
  },
};
