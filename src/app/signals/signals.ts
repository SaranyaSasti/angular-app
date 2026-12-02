import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {

  number1 = signal(1);
  number2 = signal(2);

  sum = computed(() => this.number1() + this.number2());

 items=signal(['apple','banana']);
 search=signal('app');

 searchedValue=computed(()=>this.items().filter(i=>i.includes(this.search())));
  

  constructor() {
    effect(() => {
      this.number1.set(3);
      console.log(`the total price is :${this.sum()}`);
      this.number1.update(value=>value+1);
    })
  }
}



