import { mount, shallow, ShallowWrapper } from 'enzyme';
import React from 'react';

import { Modal } from 'components';

describe('<Modal />', () => {
  // let wrapper: ReactWrapper;
  let wrapper: ShallowWrapper;

  beforeEach(() => {
    if (!document.getElementById('root')) {
      const root = document.createElement('div');
      root.setAttribute('id', 'root');
      document.body.appendChild(root);
    }

    const modalRoot = (global as any).document.createElement('div');
    modalRoot.setAttribute('id', 'modal-root');
    const body = (global as any).document.querySelector('body');
    body.appendChild(modalRoot);

    wrapper = shallow(<Modal>modal</Modal>);
  });

  afterEach(() => {
    const root = document.getElementById('root');
    if (root) {
      (root as HTMLElement & { inert?: boolean }).inert = false;
    }
  });

  it('should set focused to first input', () => {
    const newWrapper = mount(
      <Modal header="test">
        <input name="test" />
        <input name="test2" />
      </Modal>
    );
    expect(newWrapper.find('input[name="test"]').is(':focus')).toBe(true);
  });

  it('should not render with close button by dafault', () => {
    expect(wrapper.find('.modal__button-close').exists()).toBe(false);
  });

  it('should render with close button when header prop is supplied', () => {
    const newWrapper = shallow(<Modal header="heading">modal</Modal>);
    expect(newWrapper.find('.modal__close-button').exists()).toBe(true);
  });

  it('should call the onClose callback when modal overlay is clicked', () => {
    const onCloseSpy = jest.fn();
    const newWrapper = mount(
      <Modal header="heading" onClose={onCloseSpy}>
        <input name="test" />
      </Modal>
    );

    newWrapper
      .find('.modal-overlay--dark')
      .simulate('click', { e: { currentTarget: {}, target: {} } });

    expect(onCloseSpy).toHaveBeenCalledTimes(1);
  });

  it('should call the onClose callback when ESC key is pressed', () => {
    const onCloseSpy = jest.fn();
    mount(
      <Modal header="heading" onClose={onCloseSpy}>
        <input name="test" />
      </Modal>
    );

    window.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Escape',
        keyCode: 27,
        which: 27,
        bubbles: true,
      })
    );

    expect(onCloseSpy).toHaveBeenCalledTimes(1);
  });

  it('should NOT call the onClose callback when ESC key is pressed with "withOverlay={false}"', () => {
    const onCloseSpy = jest.fn();
    mount(
      <Modal header="testing" withOverlay={false} onClose={onCloseSpy}>
        <input name="test" />
      </Modal>
    );

    window.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Escape',
        bubbles: true,
      })
    );

    expect(onCloseSpy).not.toHaveBeenCalled();
  });
});
