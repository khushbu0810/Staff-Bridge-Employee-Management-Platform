import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable, tap} from 'rxjs';
import {appUrl} from '../globalUrl';
import {HttpClient} from '@angular/common/http';
import {Task} from '../models/Task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  constructor(private httpClient:HttpClient) {}

  private taskSubject = new BehaviorSubject<any[]>([]);
  task$ = this.taskSubject.asObservable();

  addTask(task:Task){
    return this.httpClient.post<Task>(`${appUrl}/task`,task).pipe(
      tap(()=>this.getAllTasks())
    );
  }

  getAllTasks(){
    return this.httpClient.get<Task[]>(`${appUrl}/task`).subscribe((data)=>{
      this.taskSubject.next(data);
    })
  }


  getTaskById(id:number):Observable<Task>{
    return this.httpClient.get<Task>(`${appUrl}/task/${id}`);
  }

  deleteTask(id:number){
    return this.httpClient.delete(`${appUrl}/task/${id}`,{responseType:'text'}).pipe(
      tap(()=>this.getAllTasks())
    )
  }

  updateTask(id:number,task:Task){
    return this.httpClient.put<Task>(`${appUrl}/task/${id}`,task).pipe(
      tap(()=>this.getAllTasks())
    )
  }

}
