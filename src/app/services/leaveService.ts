import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Leave} from '../models/Leave.model';
import {appUrl} from '../globalUrl';
import {BehaviorSubject, Observable, tap} from 'rxjs';
import {Attendance} from '../models/Attendance.model';
import {AuthService} from './authService';

@Injectable({
  providedIn: 'root',
})
export class LeaveService {

  constructor(private httpClient:HttpClient,private as:AuthService) {}

  private leaveSubject = new BehaviorSubject<any[]>([]);
  leave$ = this.leaveSubject.asObservable();

  addLeave(leave:Leave){
    return this.httpClient.post<Leave>(`${appUrl}/leave`,leave).pipe(
      tap(()=>this.getAllLeaves())
    );
  }

  getAllLeaves(){
    return this.httpClient.get<Leave[]>(`${appUrl}/leave`).subscribe((data)=>{
      this.leaveSubject.next(data);
    })
  }

  getLeaveById(id:number):Observable<Leave>{
    return this.httpClient.get<Leave>(`${appUrl}/leave/${id}`);
  }

  deleteLeave(id:number){
    return this.httpClient.delete(`${appUrl}/leave/${id}`,{responseType:'text'}).pipe(
      tap(()=>this.getAllLeaves())
    )
  }

  updateLeave(id: number | undefined, leave: Leave){
    return this.httpClient.put<Leave>(`${appUrl}/leave/${id}`,leave).pipe(
      tap(()=>this.getAllLeaves())
    )
  }

  getLeaveByEmployee(employeeId: number | null): Observable<Leave[]> {
    return this.httpClient.get<Leave[]>(`${appUrl}/leave/employee/${employeeId}`);
  }

  getMyLeaves(): Observable<Leave[]> {
    const employeeId = this.as.getAuthenticatedUserId();
    return this.getLeaveByEmployee(employeeId);
  }


}
