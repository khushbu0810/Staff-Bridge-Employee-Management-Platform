import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {AttendanceService} from '../../services/attendanceService';
import {CommonModule, DatePipe, DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-view-attendance',
  imports: [
    DatePipe,
    CommonModule
  ],
  standalone:true,
  templateUrl: './view-attendance.html',
  styleUrl: './view-attendance.css',
})
export class ViewAttendance implements OnInit{
  attendance$!: Observable<any[]>;

  constructor(private as:AttendanceService,private router:Router) {
  }

  ngOnInit(): void {
    this.attendance$=this.as.attendance$;
    this.as.getAllAttendances();
  }

  editAttendance(id:number){
    this.router.navigate(['/add-attendance',id]);
  }

  deleteAttendance(id:number){
    this.as.deleteAttendance(id).subscribe(()=>{
      console.log("deleted");
    })
  }

  calculateTotalHours(checkInTime: string, checkOutTime: string): number {
    if (!checkInTime || !checkOutTime) return 0;
    const checkIn = new Date(`1970-01-01T${checkInTime}`);
    const checkOut = new Date(`1970-01-01T${checkOutTime}`);
    const diffMs = checkOut.getTime() - checkIn.getTime();
    return diffMs > 0 ? +(diffMs / (1000 * 60 * 60)).toFixed(2) : 0;
  }

}
