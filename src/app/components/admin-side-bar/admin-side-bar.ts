import {Component, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../services/authService';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-admin-side-bar',
  imports: [
    RouterLink,
    CommonModule
  ],
  standalone:true,
  templateUrl: './admin-side-bar.html',
  styleUrl: './admin-side-bar.css',
})
export class AdminSideBar implements OnInit{
  isLoggedin = false;
  isAdmin = false;
  isOrganizer = false;
  constructor(private readonly router: Router, private readonly authService: AuthService) { }

  ngOnInit(): void {

    this.isLoggedin = this.authService.isLoggedin();
    this.isAdmin = this.authService.isAdmin();
    this.isOrganizer = this.authService.isUser();

  }

  onLogout(): void {
    this.authService.logout();
    this.isLoggedin = this.isAdmin = this.isOrganizer = false;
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
