import { Meta, StoryFn } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import React from 'react';

import { Button, Image, Navbar } from 'components';
import logo from '../../logo.svg';

export default {
  component: Navbar,
  title: 'components/Navbar',
} as Meta<typeof Navbar>;

const Template: StoryFn = () => (
  <Navbar>
    <Navbar.Item>
      <Image src={logo} alt="Stack logo" />
    </Navbar.Item>
    <Navbar.Item>
      <Button color="transparent" onClick={action('click')}>
        Log In
      </Button>
      <Button onClick={action('click')}>Register</Button>
    </Navbar.Item>
  </Navbar>
);

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: [] },
  },
};
