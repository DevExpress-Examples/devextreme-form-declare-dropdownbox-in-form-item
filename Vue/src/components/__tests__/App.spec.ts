import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import HomeContent from '../HomeContent.vue';

describe('HomeContent', () => {
  it('renders the DevExtreme widget', () => {
    const wrapper = mount(HomeContent, { attachTo: document.body });

    expect(wrapper.find('.dx-widget').exists()).toBe(true);
    wrapper.unmount();
  });
});
