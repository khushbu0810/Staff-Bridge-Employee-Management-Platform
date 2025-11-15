import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {TaskService} from '../../services/taskService';
import {CommonModule, DatePipe} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-view-task',
  imports: [
    DatePipe,
    CommonModule,
    FormsModule
  ],
  standalone:true,
  templateUrl: './view-task.html',
  styleUrl: './view-task.css',
})
export class ViewTask implements OnInit{
  task$!: Observable<any[]>;

  constructor(private ts:TaskService,private router:Router) {
  }

  ngOnInit(): void {
    this.task$=this.ts.task$;
    this.ts.getAllTasks();
  }

  markTaskAsDone(task: any) {
    task.status = 'Completed';
    task.completedDate = new Date();

    this.ts.updateTask(task.id, task).subscribe({
      next: () => {
        console.log(`Task ${task.id} marked as completed.`);
        this.ts.getAllTasks();
      },
      error: (err) => console.error('Error updating task:', err),
    });
  }

  pendingTasks(tasks: any[]) {
    return tasks.filter(t => t.status !== 'Completed');
  }

  completedTasks(tasks: any[]) {
    return tasks.filter(t => t.status === 'Completed');
  }

}
