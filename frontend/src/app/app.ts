import { Component } from '@angular/core';
import { PageComponent } from '../mapleseed/page/page.component';
import { TableColumn, TableComponent } from '../mapleseed/table/table.component';
import { SectionComponent } from '../mapleseed/section/section.component';

export interface Account {
  name: string;
  accountNumber: string;
  balance: string;
}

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

@Component({
  selector: 'app-root',
  imports: [PageComponent, TableComponent, SectionComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  accounts = accounts;
  accountColumns = accountColumns;
}
