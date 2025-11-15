import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-error',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './error.html',
  styleUrl: './error.css',
})
export class Error implements OnInit {

  countdown: number = 5;
  userRole: string = '';

  constructor(private router: Router) { }

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.userRole = localStorage.getItem('userRole') || '';
    }
    const interval = setInterval(() => {
      this.countdown--;

      if (this.countdown === 0) {
        clearInterval(interval);
        this.redirectUser();
      }
    }, 1000);
  }

  redirectUser(): void {
    if (this.userRole === 'Admin') {
      this.router.navigate(['/add-employee']);
    }
    else if (this.userRole === 'User') {
      this.router.navigate(['/view-employee']);
    }
  }
}
