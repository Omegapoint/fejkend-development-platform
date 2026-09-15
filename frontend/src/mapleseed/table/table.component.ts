import { Component, computed, input } from '@angular/core';

export interface TableColumn<T> {
  /** The text displayed in the column header */
  header: string;

  /** The key of the property to extract from the object */
  field?: keyof T;

  /** Optional function to format the data or combine multiple properties */
  valueFormatter?: (item: T) => string;
}

@Component({
  selector: 'mapleseed-table',
  standalone: true,
  templateUrl: './table.html',
  styleUrls: ['./table.css'],
})
export class TableComponent<T extends object> {
  /** Text displayed above the table */
  label = input('Table-label');

  /** Configuration array mapping headers to object fields */
  columns = input<TableColumn<T>[]>([]);

  /** Array of objects to be displayed in the table */
  data = input<T[]>([]);

  /** Values displayed in each table cell */
  cellValues = computed(() =>
    this.data().map((item) =>
      this.columns().map((col) => {
        if (col.valueFormatter) {
          return col.valueFormatter(item);
        }

        if (col.field === undefined) {
          return '';
        }

        const value = item[col.field];

        return value !== undefined && value !== null ? String(value) : '';
      }),
    ),
  );
}
