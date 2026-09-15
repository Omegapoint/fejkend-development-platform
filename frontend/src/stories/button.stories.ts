import type { Meta, StoryObj } from '@storybook/angular-vite';
import { fn } from 'storybook/test';

import { ButtonComponent, Colors } from '../mapleseed/button/button.component';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<ButtonComponent> = {
  title: 'Example/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: {
      control: 'select',
      options: ['primary', 'secondary'],
    },
  },
  // Use `fn` to spy on the clicked arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
  args: { clicked: fn() },
};

export default meta;
type Story = StoryObj<ButtonComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    backgroundColor: Colors.Primary,
    label: 'Button',
  },
};

export const PrimaryDisabled: Story = {
  args: {
    backgroundColor: Colors.Primary,
    disabled: true,
    label: 'Button',
  },
};

export const Secondary: Story = {
  args: {
    backgroundColor: Colors.Secondary,
    label: 'Button',
  },
};

export const SecondaryDisabled: Story = {
  args: {
    backgroundColor: Colors.Secondary,
    disabled: true,
    label: 'Button',
  },
};
