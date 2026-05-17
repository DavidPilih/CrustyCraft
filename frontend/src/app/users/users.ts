import { Component, inject, signal } from '@angular/core';
import { User as UserService} from '../services/user';
import { User as UserModel} from '../models/user.type';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {
  usersService = inject(UserService)
  userServiceList = signal<Array<UserModel>>([])
  ngOnInit(){
    this.usersService.getUsersFromAPI().subscribe({
      next: (data)=>this.userServiceList.set(data),
      error:(err)=>console.log("error getting data from API :" + err)
    })
  }
}
