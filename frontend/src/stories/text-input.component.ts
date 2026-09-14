import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'mapleseed-text-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mapleseed-text-input">
      <label [for]="'mapleseed-text-input' + label">{{ label }}</label>
      <input
        type="text"
        [id]="'mapleseed-text-input' + label"
        [placeholder]="placeholder"
        (change)="changed.emit($any($event.target).value)"
      />
    </div>
  `,
  styleUrls: ['./text-input.css'],
})
export class TextInputComponent {
  /** What background text should it have */
  @Input()
  placeholder: string = '';

  /** Text displayed above input */
  @Input()
  label: string | undefined;

  /** Optional lost focus handler */
  @Output()
  changed = new EventEmitter<string>();
}
