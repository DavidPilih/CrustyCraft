import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-ser',
  imports: [],
  templateUrl: './ser.html',
  styleUrl: './ser.scss',
})
export class Ser {

  message = input('Defoult greeting message');
}
