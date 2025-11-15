import {Component, OnInit} from '@angular/core';
import {EmployeeService} from '../../services/employeeService';
import {catchError, Observable, of} from 'rxjs';
import {AsyncPipe, CommonModule, DatePipe, NgForOf, NgIf} from '@angular/common';
import {Router} from '@angular/router';

@Component({
  selector: 'app-view-employee',
  imports: [
    NgIf,
    AsyncPipe,
    DatePipe,CommonModule
  ],
  standalone:true,
  templateUrl: './view-employee.html',
  styleUrl: './view-employee.css',
})

export class ViewEmployee implements OnInit{

  employee$!: Observable<any>;
  errorMessage='';

  ngOnInit(): void {
    this.employee$ = this.es.getEmployeeProfile().pipe(
      catchError(err => {
        console.error(err);
        this.errorMessage = err.status === 404 ? 'Profile not found' : 'An error occurred';
        return of(null); // Emit null so template can handle it
      })
    );
  }


  constructor(private es:EmployeeService,private route:Router) {}

  editEmployee(id:number){
    this.route.navigate(['/user-edit-employee',id]);
  }

  deleteEmployee(id:number){
    this.es.deleteEmployee(id).subscribe(()=>{
      console.log("deleted");
    })
  }

}
