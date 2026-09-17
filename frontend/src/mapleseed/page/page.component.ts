import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'mapleseed-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page.html',
  styleUrls: ['./page.css'],
})
export class PageComponent {
  /** Optional title for the left header */
  @Input()
  headerLeft: string = '';

  /** Optional title for the right header */
  @Input()
  headerRight: string = '';
}
