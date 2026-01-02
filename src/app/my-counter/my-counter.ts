import { Component, Signal, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { increment, decrement, reset } from '../../counter.action';

@Component({
  selector: 'app-my-counter',
  imports: [],
  templateUrl: './my-counter.html',
  styleUrl: './my-counter.css',
})
export class MyCounter {
  private readonly store: Store<{ count: number }> = inject(Store);
  count: Signal<number> = this.store.selectSignal((state) => state.count);

  increment() {
    this.store.dispatch(increment());
  }

  decrement() {
    this.store.dispatch(decrement());
  }

  reset() {
    this.store.dispatch(reset());
  }
}
