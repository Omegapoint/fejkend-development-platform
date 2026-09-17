import { CommonModule } from '@angular/common';
import { Component, Input, signal } from '@angular/core';

@Component({
  selector: 'mapleseed-wizard-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="wizard-page" [ngClass]="classes()">
      <ng-content />
    </div>
  `,
  styleUrls: ['./wizard.css'],
})
export class WizardPageComponent {
  // Signal so template updates even when set imperatively (bypasses zoneless CD dirty-check).
  private readonly visibleSignal = signal(false);

  @Input()
  public set visible(value: boolean) {
    this.visibleSignal.set(value);
  }

  public get visible(): boolean {
    return this.visibleSignal();
  }

  public classes(): string[] {
    return this.visibleSignal() ? [] : ['wizard-page--hidden'];
  }
}
