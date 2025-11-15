import {Component, OnInit} from '@angular/core';
import {EmployeeService} from '../../services/employeeService';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-add-employee',
  imports: [CommonModule, ReactiveFormsModule],
  standalone:true,
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee implements OnInit{
  employeeForm:FormGroup;
  editingId: number | null = null;

  departments = ["IT", "Finance", "Marketing", "Operations", "Sales", "Support"];
  roles=["Software Engineer", "Accountant", "Recruiter", "HR Executive", "Product Manager", "Sales Executive","DevOps Engineer"];
  designations=["Intern", "Junior", "Associate", "Senior", "Lead", "Manager"];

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

  addOrUpdateEmployee(){
    if(this.editingId){
      this.es.updateEmployee(this.editingId,this.employeeForm.value).subscribe(()=>{
        console.log("updated",this.employeeForm.value);
        this.router.navigate(['/admin-view-employee']);
      })
    }else{
      this.es.addEmployee(this.employeeForm.value).subscribe(()=>{
        console.log("student added",this.employeeForm.value);
        this.router.navigate(['/admin-view-employee']);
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

  get f(){
    return this.employeeForm.controls;
  }

}
