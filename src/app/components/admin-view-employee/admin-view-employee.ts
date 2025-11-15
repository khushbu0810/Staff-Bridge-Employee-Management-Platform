import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {EmployeeService} from '../../services/employeeService';
import {Router} from '@angular/router';
import {CommonModule, DatePipe} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-admin-view-employee',
  imports: [
    DatePipe,
    CommonModule,
    ReactiveFormsModule
  ],
  standalone:true,
  templateUrl: './admin-view-employee.html',
  styleUrl: './admin-view-employee.css',
})
export class AdminViewEmployee implements OnInit{
  employee$!: Observable<any[]>;

  ngOnInit(): void {
    this.employee$=this.es.employee$;
    this.es.getAllEmployees();
  }

  constructor(private es:EmployeeService,private route:Router) {}

  goBack(){
    this.route.navigate(['add-employee']);
  }
  editEmployee(id:number){
    this.route.navigate(['/add-employee',id]);
  }
  deleteEmployee(id:number){
    this.es.deleteEmployee(id).subscribe(()=>{
      console.log("deleted");
    })
  }
}
