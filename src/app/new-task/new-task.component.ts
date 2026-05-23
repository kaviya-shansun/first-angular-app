import { Component, OnInit, Output,EventEmitter, inject,Input } from '@angular/core';
import { newTask } from './new-task.model';
import { TasksService } from '../tasks/tasks.service';

@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.component.html',
  styleUrls: ['./new-task.component.css']
})
export class NewTaskComponent implements OnInit {
  @Input() userId!: string;
  @Output() close = new EventEmitter<void>();
  @Output() addTask = new EventEmitter<newTask>();
  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';


  constructor(public tasksService: TasksService) { }

  ngOnInit(): void {
  }

  onCancel(){
    this.close.emit();
  }
  onSubmit(){
    this.tasksService.addTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      date: this.enteredDate
    },this.userId)
    
    this.close.emit();
  }
}
