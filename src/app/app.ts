import { Component, signal } from '@angular/core';
import { MyCounter } from './my-counter/my-counter';

@Component({
  selector: 'app-root',
  imports: [MyCounter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('ngrx-tutorial');
}
