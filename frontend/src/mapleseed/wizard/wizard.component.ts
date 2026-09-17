import { CommonModule } from '@angular/common';
import { Component, ContentChildren, QueryList, AfterContentInit } from '@angular/core';
import { WizardPageComponent } from './wizard-page.component';

@Component({
  selector: 'mapleseed-wizard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="wizard">
      <ng-content />
    </div>
  `,
  styleUrls: ['./wizard.css'],
})
export class WizardComponent implements AfterContentInit {
  public currentPage = 0;

  @ContentChildren(WizardPageComponent)
  private pages!: QueryList<WizardPageComponent>;

  public changePage(relative: number) {
    this.currentPage = Math.min(Math.max(this.currentPage + relative, 0), this.pages.length - 1);
    this.updateVisiblePage();
  }

  ngAfterContentInit(): void {
    this.updateVisiblePage();
  }

  private updateVisiblePage(): void {
    this.pages.forEach((page, index) => {
      page.visible = index === this.currentPage;
    });
  }
}
