import { Component, OnInit } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AttendanceService } from '../../services/attendanceService';
import { Attendance } from '../../models/Attendance.model';
import {AsyncPipe, CommonModule, DatePipe, DecimalPipe, NgForOf, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-view-attendance',
  imports: [AsyncPipe, DatePipe, NgForOf, NgIf, FormsModule,CommonModule],
  standalone:true,
  templateUrl: './admin-view-attendance.html',
  styleUrls: ['./admin-view-attendance.css']
})
export class AdminViewAttendance implements OnInit {
  attendance$!: Observable<Attendance[]>;

  constructor(private as: AttendanceService) {}

  ngOnInit(): void {
    this.attendance$ = this.as.attendance$;
    this.as.getAllAttendances();
  }

  approveAttendance(attendance: Attendance) {
    const updatedAttendance = { ...attendance, approvalStatus: 'Approved' };

    this.as.updateAttendance(attendance.id, updatedAttendance).subscribe({
      next: () => {
        console.log(`Attendance ${attendance.id} marked as approved.`);
        // Update the local observable data immediately
        this.attendance$ = this.attendance$.pipe(
          map(attendances =>
            attendances.map(a =>
              a.id === attendance.id ? { ...a, approvalStatus: 'Approved' } : a
            )
          )
        );
      },
      error: (err) => console.error('Error updating attendance:', err),
    });
  }

  rejectAttendance(attendance: Attendance) {
    const updatedAttendance = { ...attendance, approvalStatus: 'Rejected' };

    this.as.updateAttendance(attendance.id, updatedAttendance).subscribe({
      next: () => {
        console.log(`Attendance ${attendance.id} marked as rejected.`);
        this.attendance$ = this.attendance$.pipe(
          map(attendances =>
            attendances.map(a =>
              a.id === attendance.id ? { ...a, approvalStatus: 'Rejected' } : a
            )
          )
        );
      },
      error: (err) => console.error('Error updating attendance:', err),
    });
  }


  pendingAttendances(attendances: any[]) {
    return attendances.filter(t => t.approvalStatus == 'Pending');
  }

  approvedAttendances(attendances: any[]) {
    return attendances.filter(t => t.approvalStatus === 'Approved');
  }

  rejectedAttendances(attendances: any[]) {
    return attendances.filter(t => t.approvalStatus === 'Rejected');
  }

  deleteAttendance(id: number) {
    this.as.deleteAttendance(id).subscribe(() => {
      console.log('deleted');
    });
  }

}
