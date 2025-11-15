import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {TaskService} from '../../services/taskService';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-add-task',
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  standalone:true,
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask implements OnInit{
  taskForm:FormGroup;
  editingId:number | null =null;

  ngOnInit(): void {
    const id=this.route.snapshot.params['id'];
    if(id){
      this.editingId= +id;
      this.ts.getTaskById(this.editingId).subscribe((data)=>{
        this.taskForm.patchValue(data);
      })
    }
  }

  constructor(private ts:TaskService,private router:Router,private route:ActivatedRoute,private fb:FormBuilder) {
    this.taskForm=fb.group({
      taskName: ['',Validators.required],
      description: [''],
      dueDate: ['',Validators.required],
      completedDate: ['',Validators.required],
      status: ['Pending'],
      priority: [''],
      assignee: ['',Validators.required],
      remarks: ['']
    })
  }


  addOrUpdateTask(){

    this.taskForm.value.startDate=new Date().toISOString().split('T')[0];

    if(this.editingId){
      this.ts.updateTask(this.editingId,this.taskForm.value).subscribe(()=>{
        console.log("Task updated",this.taskForm.value);
        this.router.navigate(['/admin-view-task']);
      })
    }
    this.ts.addTask(this.taskForm.value).subscribe(()=>{
      console.log("Task added",this.taskForm.value);
      this.router.navigate(['/admin-view-task']);
    })
  }

  get f(){
    return this.taskForm.controls;
  }
}
