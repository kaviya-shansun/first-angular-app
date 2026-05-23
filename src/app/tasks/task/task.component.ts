import { Component, Input, OnInit } from '@angular/core';
import { task } from './task.model';
import { TasksService } from '../tasks.service';
@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {

  @Input() task!:task;
  constructor(private tasksService: TasksService) { }

  ngOnInit(): void {
  }

  hideTask(){
    this.tasksService.removeTask(this.task.id);
  } 
}
