import {Component, OnInit} from '@angular/core';
import {AttendanceService} from '../../services/attendanceService';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-add-attendance',
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  standalone:true,
  templateUrl: './add-attendance.html',
  styleUrl: './add-attendance.css',
})
export class AddAttendance implements OnInit{
  attendanceForm:FormGroup;
  editingId:number|null=null;


  ngOnInit(): void {
    const id=this.route.snapshot.params['id'];
    if(id){
      this.editingId= +id;
      this.as.getAttendanceById(this.editingId).subscribe((data)=>{
        this.attendanceForm.patchValue(data);
      });
    }
  }

  constructor(private as:AttendanceService,private router:Router,private route:ActivatedRoute,private fb:FormBuilder) {
    this.attendanceForm=fb.group({
      todayDate: ['',Validators.required],
      checkInTime: ['',Validators.required],
      checkOutTime:  ['',Validators.required],
      totalHours:[''],
      approvalStatus:  ['Pending']
    })
  }

  addOrUpdate(){
    if(this.editingId){
      this.as.updateAttendance(this.editingId, this.attendanceForm.value).subscribe(()=>{
        console.log("updated",this.attendanceForm.value);
        this.router.navigate(['/user-view-attendance']);
      })
    }else{
      this.as.addAttendance(this.attendanceForm.value).subscribe(()=>{
        console.log("Attendance added",this.attendanceForm.value);
        this.router.navigate(['/user-view-attendance']);
      })
    }
  }

  get f(){
    return this.attendanceForm.controls;
  }

}
