import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { User } from './user.model';
@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {

  // @Input() id!:string;
  // @Input() avatar!: string;
  // @Input() name!:string;
  // @Input() user!:{
  //   id: string,
  //   name: string,
  //   avatar: string
  // };
  @Input() user!:User;
  @Input() selectedId!:boolean;
  @Output() select = new EventEmitter();

  constructor() { }

  get imagePath(){
    return 'assets/users/'+ this.user.avatar;
  }

  onSelectedUser(){
    this.select.emit(this.user.id);
    // console.log(this.id);
  }

  ngOnInit(): void {
  }

}
