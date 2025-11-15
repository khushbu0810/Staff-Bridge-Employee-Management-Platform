import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {Observable} from 'rxjs';
import {LeaveService} from '../../services/leaveService';
import {Router} from '@angular/router';

@Component({
  selector: 'app-view-leave',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './view-leave.html',
  styleUrl: './view-leave.css',
})
export class ViewLeave implements OnInit{

  leave$!: Observable<any[]>;
  errorMessage='';

  constructor(private ls:LeaveService,private router:Router) {
  }

  ngOnInit(): void {
    this.leave$= this.ls.getMyLeaves();
  }

  editLeave(id:number){
    this.router.navigate(['/add-leave',id]);
  }

  deleteLeave(id:number){
    this.ls.deleteLeave(id).subscribe(()=>{
      console.log("deleted");
    })
  }


}
