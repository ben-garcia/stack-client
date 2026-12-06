import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { Header } from 'components';
import { HeaderProps } from './types';

export default {
  args: {
    as: 'h1',
    heading: 'This is important',
    position: 'center',
  },
  argTypes: {
    as: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    },
    heading: {
      control: 'text',
    },
    position: {
      control: 'select',
      options: ['left', 'center', 'right'],
    },
  },
  compoennt: Header,
  title: 'components/Header',
} as Meta<typeof Header>;

const Template: StoryFn<HeaderProps> = args => <Header {...args} />;

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: ['as', 'heading', 'position'] },
  },
};
