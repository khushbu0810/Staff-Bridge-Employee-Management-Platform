import {Component, OnInit} from '@angular/core';
import {map, Observable} from 'rxjs';
import {LeaveService} from '../../services/leaveService';
import {Router} from '@angular/router';
import {CommonModule, DatePipe} from '@angular/common';
import {Leave} from '../../models/Leave.model';

@Component({
  selector: 'app-admin-view-leave',
  imports: [
    DatePipe,
    CommonModule
  ],
  standalone:true,
  templateUrl: './admin-view-leave.html',
  styleUrl: './admin-view-leave.css',
})
export class AdminViewLeave implements OnInit{

  leave$!: Observable<any[]>;

  constructor(private ls:LeaveService,private router:Router) {}

  ngOnInit(): void {
    this.leave$=this.ls.leave$;
    this.ls.getAllLeaves();
  }

  approveLeave(leave: Leave) {
    const updatedLeave = { ...leave, status: 'Approved' };
    this.ls.updateLeave(leave.id, updatedLeave).subscribe({
      next: () => {
        console.log(`Leave ${leave.id} marked as approved.`);
        this.leave$ = this.leave$.pipe(
          map(leaves =>
            leaves.map(a =>
              a.id === leave.id ? { ...a, status: 'Approved' } : a
            )
          )
        );
      },
      error: (err) => console.error('Error updating leave:', err),
    });
  }

  rejectLeave(leave: Leave) {
    const updatedLeave = { ...leave, status: 'Rejected' };
    this.ls.updateLeave(leave.id, updatedLeave).subscribe({
      next: () => {
        console.log(`Leave ${leave.id} marked as rejected.`);
        this.leave$ = this.leave$.pipe(
          map(leaves =>
            leaves.map(a =>
              a.id === leave.id ? { ...a, status: 'Rejected' } : a
            )
          )
        );
      },
      error: (err) => console.error('Error updating leave:', err),
    });
  }




  pendingLeaves(leaves: any[]) {
    return leaves.filter(t => t.status == 'Pending');
  }

  approvedLeaves(leaves: any[]) {
    return leaves.filter(t => t.status === 'Approved');
  }

  rejectedLeaves(leaves: any[]) {
    return leaves.filter(t => t.status === 'Rejected');
  }


}
