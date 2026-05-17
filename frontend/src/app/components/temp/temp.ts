import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-temp',
  imports: [],
  templateUrl: './temp.html',
  styleUrl: './temp.scss',
})
export class Temp {
  current_counter = signal(0);
  increment(){
    this.current_counter.set(this.current_counter()+1);
  }
  decriment(){
    this.current_counter.set(this.current_counter()-1);
  }
  reset(){
    this.current_counter.set(0);
  }

}
