import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { Icon } from 'components';
import { IconProps } from './types';

export default {
  args: {
    color: 'black',
    isLoading: false,
    size: 'md',
    type: 'user',
  },
  argTypes: {
    color: {
      control: 'select',
      options: [
        'aquamarine',
        'black',
        'blue',
        'dim-grey',
        'golden',
        'green',
        'green-yellow',
        'lawn-green',
        'orange',
        'orange-red',
        'purple',
        'red',
        'teal',
        'white',
        'yellow',
      ],
    },
    isLoading: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['xm', 'sm', 'md', 'lg', 'xlg', 'xxl'],
    },
    type: {
      control: 'select',
      options: [
        'checkmark',
        'chevron-down',
        'chevron-left',
        'chevron-right',
        'chevron-up',
        'circle',
        'hamburger-menu',
        'hash',
        'info',
        'lock',
        'pencil',
        'plus',
        'spinner',
        'times',
        'user',
      ],
    },
  },
  component: Icon,
  title: 'components/Icon',
} as Meta<typeof Icon>;

const Template: StoryFn<IconProps> = args => <Icon {...args} />;

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: ['color', 'isLoading', 'size', 'type'] },
  },
};
