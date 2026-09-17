import type { Meta, StoryObj } from '@storybook/angular-vite';
import { WizardComponent } from '../mapleseed/wizard/wizard.component';
import { WizardPageComponent } from '../mapleseed/wizard/wizard-page.component';
import { SectionComponent } from '../mapleseed/section/section.component';
import { ButtonComponent } from '../mapleseed/button/button.component';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<WizardComponent> = {
  title: 'example/Wizard',
  component: WizardComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<WizardComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [WizardPageComponent, SectionComponent, ButtonComponent],
    },
    template: `
      <mapleseed-wizard #wizard>
        <mapleseed-wizard-page>      
            <mapleseed-section header="First Page Header">
                <div section-body>
                    <p>First page body.</p>
                </div>
                <div section-footer>
                  <mapleseed-button backgroundColor="secondary" label="Cancel"></mapleseed-button>
                  <mapleseed-button backgroundColor="primary" label="Save"></mapleseed-button>
                </div>
            </mapleseed-section>
            </mapleseed-wizard-page>
        <mapleseed-wizard-page>
                    <mapleseed-section header="Second Page Header">
                <div section-body>
                    <p>Second page body.</p>
                </div>
                <div section-footer>
                  <mapleseed-button backgroundColor="secondary" label="Cancel"></mapleseed-button>
                  <mapleseed-button backgroundColor="primary" label="Save"></mapleseed-button>
                </div>
            </mapleseed-section>
        </mapleseed-wizard-page>
        <mapleseed-wizard-page>
                    <mapleseed-section header="Third Page Header">
                <div section-body>
                    <p>Third page body.</p>
                </div>
                <div section-footer>
                  <mapleseed-button backgroundColor="secondary" label="Cancel"></mapleseed-button>
                  <mapleseed-button backgroundColor="primary" label="Save"></mapleseed-button>
                </div>
            </mapleseed-section>
        </mapleseed-wizard-page>
        <mapleseed-wizard-page>
            <mapleseed-section header="Fourth Page Header">
                <div section-body>
                    <p>Fourth page body.</p>
                </div>
                <div section-footer>
                  <mapleseed-button backgroundColor="secondary" label="Cancel"></mapleseed-button>
                  <mapleseed-button backgroundColor="primary" label="Save"></mapleseed-button>
                </div>
            </mapleseed-section>
        </mapleseed-wizard-page>
      </mapleseed-wizard>
      <div style="margin: 16px 0px; display: flex; justify-content: space-between;"> 
      <mapleseed-button label="Previous Page" (clicked)="wizard.changePage(-1)" [disabled]="wizard.currentPage === 0" />
      <mapleseed-button label="Next Page" (clicked)="wizard.changePage(1)" [disabled]="wizard.currentPage === 3" />
      </div>
    `,
  }),
};
