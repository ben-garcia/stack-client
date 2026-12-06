import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { Placeholder } from 'components';
import { PlaceholderProps } from './types';

export default {
  args: {
    color: 'dark',
    numberOfTags: 1,
    type: 'message',
  },
  argTypes: {
    color: {
      control: 'radio',
      options: ['light', 'dark'],
    },
    numberOfTags: {
      control: {
        type: 'number',
        min: 1,
        max: 10,
      },
    },
    type: {
      control: 'select',
      options: ['info', 'list', 'message'],
    },
  },
  component: Placeholder,
  title: 'components/Placeholder',
} as Meta<typeof Placeholder>;

const Template: StoryFn<PlaceholderProps> = args => (
  <div style={{ height: '50vh', width: '50vw' }}>
    <Placeholder {...args} />
  </div>
);

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: ['color', 'numberOfTags', 'type'] },
  },
};
