import { Component } from '@angular/core';
import { DUMMY_USERS } from './dummy-users';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  users=DUMMY_USERS;
  selectedUserId?:string;
  title = 'first-angular-app';

  get selectedUser(){
    return this.users.find((user)=>user.id === this.selectedUserId)
  }

  OnSelectUser(id: string){
    this.selectedUserId = id; //state
  }
}
