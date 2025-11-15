import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {EmployeeService} from '../../services/employeeService';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-user-edit-employee',
  imports: [CommonModule, ReactiveFormsModule],
  standalone:true,
  templateUrl: './user-edit-employee.html',
  styleUrl: './user-edit-employee.css',
})
export class UserEditEmployee implements OnInit{
  employeeForm:FormGroup;
  editingId: number | null = null;

  constructor(private es:EmployeeService,private fb:FormBuilder,private router:Router,private route:ActivatedRoute) {
    this.employeeForm=fb.group({
      firstName: ['',Validators.required],
      lastName: [''],
      email:['',Validators.required],
      gender:[''],
      phoneNumber: ['',[Validators.required]],
      address: [''],
      designation: [''],
      profilePicture: [''],
      dateOfJoining: ['',Validators.required],
      department:[''],
      role: ['']
    })
  }

  UpdateEmployee(){
    if(this.editingId){
      this.es.updateEmployee(this.editingId,this.employeeForm.value).subscribe(()=>{
        console.log("updated",this.employeeForm.value);
        this.router.navigate(['/view-employee']);
      })
    }
  }

  ngOnInit(): void {
    const id=this.route.snapshot.params['id'];
    if(id){
      this.editingId= +id;
      this.es.getEmployeeById(this.editingId).subscribe((data)=>{
        this.employeeForm.patchValue(data);
      });
    }
  }

  goBack(){
    this.router.navigate(['view-employee']);
  }

  get f(){
    return this.employeeForm.controls;
  }

}
