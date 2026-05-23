import { Component, Input, OnInit } from '@angular/core';
import { newTask } from '../new-task/new-task.model';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit {
  ngOnInit(): void {
  }
  constructor(private taskServics: TasksService){

  }
  @Input() userId!:string;
  @Input() name!: string;
  isAddingTasks = false;

  get SelectedUserId(){
    return this.taskServics.getUserTask(this.userId);
  }

  onStartAddTask(){
    console.log("clicked");
    this.isAddingTasks = true;
  }

  onCloseAddTask(){
    this.isAddingTasks = false;
  }

}
