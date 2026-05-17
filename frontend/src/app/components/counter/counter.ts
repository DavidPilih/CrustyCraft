import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  counter_value = signal(0)
  increment(){
    this.counter_value.set(this.counter_value()+1);
  }
  decrement(){
    this.counter_value.set(this.counter_value()-1);
  }
  reset(){
    this.counter_value.set(0);
  }
}
