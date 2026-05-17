import { Component, input, signal } from '@angular/core';
import { Ser } from '../ser/ser';
import { Counter } from '../counter/counter';

@Component({
  selector: 'app-register',
  imports: [Ser, Counter],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  title = signal('My first app');
  myvar = 'my second app'
  message = signal('Hello from register')
  keyupHandler(event: KeyboardEvent){
  console.log(`user pressed ${event.key}`);
}
}
