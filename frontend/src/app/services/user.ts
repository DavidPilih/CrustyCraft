import { inject, Injectable, signal } from '@angular/core';
import { User as Usermodel } from '../models/user.type';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class User {
  http = inject(HttpClient)
  ngOnInit(){
  }
  getUsersFromAPI(){
    const url = "http://localhost:3000/all";
    return this.http.get<Array<Usermodel>>(url);
  }

}
