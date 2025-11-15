import {Component, OnInit, signal} from '@angular/core';
import {NavigationEnd, Router, RouterLink, RouterOutlet} from '@angular/router';
import {CommonModule, NgIf} from '@angular/common';
import {AuthService} from './services/authService';
import {filter} from 'rxjs';
import {SignUp} from './components/sign-up/sign-up';
import {USerSideBar} from './components/user-side-bar/user-side-bar';
import {AdminSideBar} from './components/admin-side-bar/admin-side-bar';
import {Login} from './components/login/login';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, USerSideBar, AdminSideBar],
  standalone:true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  isLoggedIn = false;
  isUser = false;
  isAdmin = false;
  userName='';

  ngOnInit(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.checkAuthAndRedirect();
    });

    this.checkAuthAndRedirect();
  }

  checkAuthAndRedirect(): void {
    this.isLoggedIn = this.authService.isLoggedin();
    this.isUser = this.authService.isUser();
    this.isAdmin = this.authService.isAdmin();
    const currentUrl = this.router.url;
    const publicRoutes = ['/', '/home', '/login', '/signup']

    if (!this.isLoggedIn && this.authService.isTokenExpired()) {
      if (typeof window !== 'undefined') {
        localStorage.clear();
      }
      if (!publicRoutes.includes(currentUrl)) {
        this.router.navigate(['/login']);
      }
    }
    this.userName=this.authService.getAuthenticatedUsername() || '';

  }
  constructor(private router:Router,private authService:AuthService) {}

  protected readonly title = signal('hr-angularapp');
}
