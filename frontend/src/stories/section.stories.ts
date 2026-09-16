import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { SectionComponent } from '../mapleseed/section/section.component';
import { ButtonComponent } from '../mapleseed/button/button.component';

const meta: Meta<SectionComponent> = {
  title: 'Example/Section',
  component: SectionComponent,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [ButtonComponent],
    }),
  ],
};

export default meta;
type Story = StoryObj<SectionComponent>;

export const WithButtons: Story = {
  render: () => ({
    template: `
      <mapleseed-section header="Header">
        <div section-body>
          <p>This is the body.</p>
        </div>
        <div section-footer>
          <mapleseed-button backgroundColor="secondary" label="Cancel"></mapleseed-button>
          <mapleseed-button backgroundColor="primary" label="Save"></mapleseed-button>
        </div>
      </mapleseed-section>
    `,
  }),
};

export const TextFooter: Story = {
  render: () => ({
    template: `
      <mapleseed-section header="Header">
        <div section-body>
          <p>This is the body.</p>
        </div>
        <div section-footer>
          <small>Last updated today</small>
        </div>
      </mapleseed-section>
    `,
  }),
};
