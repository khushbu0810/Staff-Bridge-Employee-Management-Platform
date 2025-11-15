import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../services/authService';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-user-side-bar',
  imports: [CommonModule, RouterLink],
  standalone:true,
  templateUrl: './user-side-bar.html',
  styleUrl: './user-side-bar.css',
})
export class USerSideBar implements OnInit{
  username: string | null = '';
  userRole: string | null = '';

  constructor(private authService:AuthService,private router:Router) {}

  ngOnInit() {
    if(this.authService.isLoggedin()){
      this.username=this.authService.getAuthenticatedUsername();
      this.userRole=this.authService.getAuthenticatedUserRole();
    }
  }

  onLogout():void{
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }

}
