import { Component } from '@angular/core';

export interface Account {
  name: string;
  accountNumber: string;
  balance: string;
}
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
