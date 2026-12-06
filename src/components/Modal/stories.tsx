import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { Modal } from 'components';
import { ModalProps } from './types';

export default {
  args: {
    nonModal: false,
    size: 'md',
    withOverlay: true,
  },
  argTypes: {
    nonModal: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'fullscreen'],
    },
    withOverlay: {
      control: 'boolean',
    },
  },
  component: Modal,
  title: 'components/Modal',
} as Meta<typeof Modal>;

const Template: StoryFn<ModalProps> = args => (
  <Modal {...args}>This is a Modal</Modal>
);

export const Basic = {
  render: Template,
  args: {},
  parameters: {
    controls: { include: ['nonModal', 'size', 'withOverlay'] },
  },
};
// .add('with RegisterPage', () => (
//   <Modal header="Register">
//     <RegisterPage
//       setLoginModalIsOpen={() => {}}
//       setRegisterModalIsOpen={() => {}}
//     />
//   </Modal>
// ));
