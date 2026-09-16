import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'mapleseed-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="mapleseed-section">
      <header class="section-header">
        {{ header }}
      </header>
      <div class="section-body">
        <ng-content select="[section-body]" />
      </div>
      <footer class="section-footer">
        <ng-content select="[section-footer]" />
      </footer>
    </section>
  `,
  styleUrls: ['./section.css'],
})

/**
 * Layout container with a header and optional projected content for a body and footer.
 * Add the attributes `section-body` and `section-footer` to projected content.
 */
export class SectionComponent {
  /** Text displayed in the section header */
  @Input()
  header = '';
}
