import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {LeaveService} from '../../services/leaveService';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-add-leave',
  imports: [CommonModule, ReactiveFormsModule],
  standalone:true,
  templateUrl: './add-leave.html',
  styleUrl: './add-leave.css',
})
export class AddLeave implements OnInit{
  leaveForm:FormGroup;
  editingId:number | null =null;

  ngOnInit(): void {
    const id=this.route.snapshot.params['id'];
    if(id){
      this.editingId= +id;
      this.ls.getLeaveById(this.editingId).subscribe((data)=>{
        this.leaveForm.patchValue(data);
      })
    }
  }

  constructor(private ls:LeaveService,private router:Router,private route:ActivatedRoute,private fb:FormBuilder) {
    this.leaveForm=fb.group({
      leaveTitle: ['',Validators.required],
      leaveType: [''],
      startDate:  ['',Validators.required],
      endDate:  ['',Validators.required],
      reason: ['',Validators.required],
      status: ['Pending'],
      appliedDate:  ['',Validators.required],
      numberOfDays: []
    })
  }

  calculateNumberOfDays() {
    const start = this.leaveForm.value.startDate;
    const end = this.leaveForm.value.endDate;

    if (start && end) {
      const startDate = new Date(start);
      const endDate = new Date(end);

      const diffTime = endDate.getTime() - startDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

      this.leaveForm.patchValue({ numberOfDays: diffDays > 0 ? diffDays : 0 });
    } else {
      this.leaveForm.patchValue({ numberOfDays: 0 });
    }
  }


  addOrUpdateLeave(){
    if(this.editingId){
      this.ls.updateLeave(this.editingId, this.leaveForm.value).subscribe(()=>{
        console.log("Leave updated",this.leaveForm.value);
        this.router.navigate(['/view-leave']);
      })
    }
    this.ls.addLeave(this.leaveForm.value).subscribe(()=>{
      console.log("Leave added",this.leaveForm.value);
      this.router.navigate(['/view-leave']);
    })
  }

  get f(){
    return this.leaveForm.controls;
  }

}
