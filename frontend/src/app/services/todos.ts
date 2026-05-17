import { inject, Injectable } from '@angular/core';
import { TodoModel } from '../models/todo.type';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Todos {
  http = inject(HttpClient)
  todoItems: Array<TodoModel> = [
    {
    title: "hejj",
    id: 1,
    userId: 1,
    completed: false
  },
      {
    title: "hejj1",
    id: 2,
    userId: 2,
    completed: false
  },
      {
    title: "hejj2",
    id: 3,
    userId: 3,
    completed: false
  },
      {
    title: "hejj3",
    id: 4,
    userId: 4,
    completed: false
  },
]
getTodosFromAPI(){
  const url = "http://localhost:3000/"
  return this.http.get(url)
}
}
