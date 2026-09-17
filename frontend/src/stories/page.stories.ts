import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { PageComponent } from './../mapleseed/page/page.component';
import { SectionComponent } from './../mapleseed/section/section.component';
import { TableColumn, TableComponent } from './../mapleseed/table/table.component';

export interface Account {
  name: string;
  accountNumber: string;
  balance: string;
}

// Extra template-only args used by stories that aren't PageComponent inputs.
type PageStoryArgs = PageComponent & {
  accountColumns: TableColumn<Account>[];
  accounts: Account[];
};

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<PageStoryArgs> = {
  title: 'Example/Page',
  component: PageComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [SectionComponent, TableComponent],
    }),
  ],
};

const accounts: Account[] = [
  {
    name: 'Everyday account',
    accountNumber: '1234 56 78901',
    balance: '24 500.50 SEK',
  },
  {
    name: 'Holiday savings',
    accountNumber: '1234 56 78902',
    balance: '18 750.00 SEK',
  },
];

const accountColumns: TableColumn<Account>[] = [
  { header: 'Account', field: 'name' },
  { header: 'Account number', field: 'accountNumber' },
  { header: 'Balance', field: 'balance' },
];

export default meta;
type Story = StoryObj<PageStoryArgs>;
export const Default: Story = {
  render: () => ({
    template: `
    <mapleseed-page headerLeft="Text example" headerRight="Section example">
    <div page-left>
      <p>This is a paragraph.</p>
    </div>
      <div page-right>
        <mapleseed-section header="Section title">
          <div section-body>
            <p>Here is an example body of the section.</p>
          </div>
          <div section-footer>
            <small>Last updated today</small>
          </div>
        </mapleseed-section>
      </div>
    </mapleseed-page>
    `,
  }),
};

export const WithSectionAndTable: Story = {
  args: {
    accountColumns,
    accounts,
  },
  render: (args) => ({
    props: args,
    template: `
    <mapleseed-page headerLeft="Table example" headerRight="Section example">
    <div page-left>
        <mapleseed-table
         label="My accounts"
         [columns]="accountColumns"
         [data]="accounts"
       ></mapleseed-table>
    </div>
      <div page-right>
        <mapleseed-section header="Section title">
          <div section-body>
            <p>Here is an example body of the section.</p>
          </div>
          <div section-footer>
            <small>Last updated today</small>
          </div>
        </mapleseed-section>
      </div>
    </mapleseed-page>
    `,
  }),
};
