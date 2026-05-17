import { Component, inject, OnInit, signal } from '@angular/core';
import { Todos as TodosService} from '../services/todos';
import { TodoModel } from '../models/todo.type';
@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos implements OnInit {
  toDoService = inject(TodosService)
    toDoList = signal<Array<TodoModel>>([]);
  ngOnInit(){
    console.log(this.toDoService.todoItems)
    this.toDoList.set(this.toDoService.todoItems)
  }
}
