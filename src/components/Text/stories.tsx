import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { Text } from 'components';
import { TextProps } from './types';

export default {
  args: {
    // textPosition: 'center',
    tag: 'p',
    size: 'md',
  },
  argTypes: {
    textPosition: {
      control: 'select',
      options: ['left', 'center', 'right'],
    },
    tag: {
      control: 'select',
      options: ['p', 'span', 'div'],
    },
    size: {
      control: 'select',
      options: ['xm', 'sm', 'md', 'lg', 'xlg'],
    },
  },
  component: Text,
  title: 'components/Text',
} as Meta<typeof Text>;

const Template: StoryFn<TextProps> = args => (
  <Text {...args}>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.(size: xm)
  </Text>
);

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: ['textPosition', 'tag', 'size'] },
  },
};
