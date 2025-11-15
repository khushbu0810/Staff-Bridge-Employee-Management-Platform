import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BehaviorSubject, Observable, tap} from 'rxjs';
import {appUrl} from '../globalUrl';
import {Attendance} from '../models/Attendance.model';
import {AuthService} from './authService';

@Injectable({
  providedIn: 'root',
})
export class AttendanceService {
  constructor(private httpClient:HttpClient,private as:AuthService) {}

  private attendanceSubject = new BehaviorSubject<any[]>([]);
  attendance$ = this.attendanceSubject.asObservable();

  // addAttendance(attendance:Attendance){
  //   return this.httpClient.post<Attendance>(`${appUrl}/attendance`,attendance).pipe(
  //     tap(()=>this.getAllAttendances())
  //   );
  // }

  addAttendance(data: any) {
    const token = localStorage.getItem('token');
    return this.httpClient.post(`${appUrl}/attendance`, data, {
      headers: { Authorization: token ?? '' }
    });
  }


  getAllAttendances(){
    return this.httpClient.get<Attendance[]>(`${appUrl}/attendance`).subscribe((data)=>{
      this.attendanceSubject.next(data);
    })
  }

  getAttendanceById(id:number):Observable<Attendance>{
    return this.httpClient.get<Attendance>(`${appUrl}/attendance/${id}`);
  }

  deleteAttendance(id:number){
    return this.httpClient.delete(`${appUrl}/attendance/${id}`,{responseType:'text'}).pipe(
      tap(()=>this.getAllAttendances())
    )
  }

  updateAttendance(id: number | undefined, attendance: Attendance){
    return this.httpClient.put<Attendance>(`${appUrl}/attendance/${id}`,attendance).pipe(
      tap(()=>this.getAllAttendances())
    )
  }

  getAttendanceByEmployee(employeeId: number | null): Observable<Attendance[]> {
    return this.httpClient.get<Attendance[]>(`${appUrl}/attendance/employee/${employeeId}`);
  }

  getMyAttendance(): Observable<Attendance[]> {
    const employeeId = this.as.getAuthenticatedUserId();
    return this.getAttendanceByEmployee(employeeId);
  }

}
