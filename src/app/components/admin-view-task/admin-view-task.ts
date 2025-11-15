import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {TaskService} from '../../services/taskService';
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-admin-view-task',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './admin-view-task.html',
  styleUrl: './admin-view-task.css',
})
export class AdminViewTask implements OnInit{
  task$!: Observable<any[]>;

  constructor(private ts:TaskService,private router:Router) {
  }

  ngOnInit(): void {
    this.task$=this.ts.task$;
    this.ts.getAllTasks();
  }

  editTask(id:number){
    this.router.navigate(['/add-task',id]);
  }

  deleteTask(id:number){
    this.ts.deleteTask(id).subscribe(()=>{
      console.log("deleted");
    })
  }
}
