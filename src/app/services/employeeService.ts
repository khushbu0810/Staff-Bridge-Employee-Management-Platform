import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BehaviorSubject, Observable, tap} from 'rxjs';
import {Employee} from '../models/Employee.model';
import {appUrl} from '../globalUrl';
import {AuthService} from './authService';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  constructor(private httpClient:HttpClient,private as:AuthService) {}

  private employeeSubject = new BehaviorSubject<any[]>([]);
  employee$ = this.employeeSubject.asObservable();

  addEmployee(employee:Employee){
    return this.httpClient.post<Employee>(`${appUrl}/employee`,employee).pipe(
      tap(()=>this.getAllEmployees())
    );
  }
  getAllEmployees(){
    this.httpClient.get<Employee[]>(`${appUrl}/employee`).subscribe(data=>{
      this.employeeSubject.next(data);
    })
  }

  getEmployeeById(id:number):Observable<Employee>{
    return this.httpClient.get<Employee>(`${appUrl}/employee/${id}`);
  }

  getEmployeeProfile():Observable<Employee>{
    console.log(this.as.getAuthenticatedUserId());
    const userId=this.as.getAuthenticatedUserId();
    return this.httpClient.get<Employee>(`${appUrl}/employee/${userId}`);
  }

  deleteEmployee(id:number){
    return this.httpClient.delete(`${appUrl}/employee/${id}`,{responseType:'text'}).pipe(
      tap(()=>this.getAllEmployees())
    )
  }

  updateEmployee(id:number,employee:Employee){
    return this.httpClient.put<Employee>(`${appUrl}/employee/${id}`,employee).pipe(
      tap(()=>this.getAllEmployees())
    )
  }

}
