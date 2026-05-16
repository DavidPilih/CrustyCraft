import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CostumerList } from './components/costumer-list/costumer-list';
import { Register } from './components/register/register';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CostumerList, Register],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
  message = signal('hello from root')
}
