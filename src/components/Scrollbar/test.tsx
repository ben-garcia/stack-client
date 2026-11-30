import { mount, ReactWrapper } from 'enzyme';
import React from 'react';

import Scrollbar from '.';

describe('<Scrollbar />', () => {
  let wrapper: ReactWrapper;

  beforeEach(() => {
    wrapper = mount(
      <Scrollbar color="dark">
        <div>scrollbar</div>
      </Scrollbar>
    );
  });

  it('should be defined', () => {
    expect(wrapper).toBeDefined();
  });

  it('should NOT render "scrollbar slider" when the content isnt tall enough', () => {
    expect(wrapper.find('.scrollbar__slider').exists()).toBe(false);
  });
});
