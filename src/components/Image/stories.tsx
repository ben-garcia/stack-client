import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { Image } from 'components';
import logo from '../../logo.svg';
import { ImageProps } from './types';

export default {
  args: {
    size: 'md',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xlg'],
    },
  },
  component: Image,
  title: 'components/Image',
} as Meta<typeof Image>;

const Template: StoryFn<ImageProps> = args => (
  <Image {...args} src={logo} alt="Stack logo" />
);

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: ['size'] },
  },
};
