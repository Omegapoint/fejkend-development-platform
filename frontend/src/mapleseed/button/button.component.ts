import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

export enum Colors {
  Primary = 'primary',
  Secondary = 'secondary',
}

@Component({
  selector: 'mapleseed-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button type="button" [disabled]="disabled" (click)="clicked.emit($event)" [ngClass]="classes">
      {{ label }}
    </button>
  `,
  styleUrls: ['./button.css'],
})
export class ButtonComponent {
  /**
   * Button contents
   *
   * @required
   */
  @Input()
  label = 'Button';
  /** What background color to use */

  @Input()
  backgroundColor: Colors = Colors.Primary;

  /** Is button clickable */
  @Input()
  disabled: boolean = false;

  public get classes(): string[] {
    const colorName = this.backgroundColor === Colors.Primary ? 'primary' : 'secondary';
    const buttonColor = this.disabled ? `${colorName}--disabled` : colorName;

    return ['mapleseed-button', `mapleseed-button--${buttonColor}`];
  }

  /** Optional click handler */
  @Output()
  clicked = new EventEmitter<Event>();
}
