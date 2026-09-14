import type { Meta, StoryObj } from '@storybook/angular-vite';

import { TextInputComponent } from './text-input.component';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<TextInputComponent> = {
  title: 'Example/Text Input',
  component: TextInputComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<TextInputComponent>;
export const Default: Story = {};
