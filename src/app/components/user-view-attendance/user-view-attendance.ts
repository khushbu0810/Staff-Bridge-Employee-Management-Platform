import {Component, OnInit} from '@angular/core';
import {catchError, Observable, of} from 'rxjs';
import {AttendanceService} from '../../services/attendanceService';
import {Router} from '@angular/router';
import {AsyncPipe, DatePipe, DecimalPipe, NgForOf, NgIf, NgStyle} from '@angular/common';
import {EmployeeService} from '../../services/employeeService';

@Component({
  selector: 'app-user-view-attendance',
  imports: [
    AsyncPipe,
    DatePipe,
    DecimalPipe,
    NgForOf,
    NgIf,
    NgStyle
  ],
  templateUrl: './user-view-attendance.html',
  styleUrl: './user-view-attendance.css',
})
export class UserViewAttendance implements OnInit{
  attendance$!: Observable<any[]>;
  errorMessage='';

  constructor(private as:AttendanceService,private router:Router) {}

  ngOnInit(): void {
    this.attendance$ = this.as.getMyAttendance();
  }

  deleteAttendance(id:number){
    this.as.deleteAttendance(id).subscribe(()=>{
      console.log("deleted");
    })
  }

  editAttendance(id:number){
    this.router.navigate(['/add-attendance',id]);
  }

  calculateTotalHours(checkInTime: string, checkOutTime: string): number {
    if (!checkInTime || !checkOutTime) return 0;
    const checkIn = new Date(`1970-01-01T${checkInTime}`);
    const checkOut = new Date(`1970-01-01T${checkOutTime}`);
    const diffMs = checkOut.getTime() - checkIn.getTime();
    return diffMs > 0 ? +(diffMs / (1000 * 60 * 60)).toFixed(2) : 0;
  }
}

