import {Component, ViewChild} from '@angular/core';
import {FormsModule, NgForm} from '@angular/forms';
import {LoginModel} from '../../models/Login.model';
import {AuthService} from '../../services/authService';
import {Router, RouterLink} from '@angular/router';
import {CommonModule} from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  standalone:true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  @ViewChild('loginForm') loginForm!: NgForm;

  loginInfo: LoginModel = { email: '', password: '' };
  errorMessage = '';


  isPopupVisible: boolean = false;
  enteredCode: string = '';

  onSignUpLinkClick(event: Event): void {
    event.preventDefault();
    this.isPopupVisible = true;
  }
  closePopup(): void {
    this.isPopupVisible = false;
    this.enteredCode = '';
  }
  verifyCode(): void {
    const correctCode = '1111'; // your security code
    if (this.enteredCode === correctCode) {
      alert('Security code verified successfully!');
      this.isPopupVisible = false;
      this.router.navigate(['/signup']);
    } else {
      alert('Incorrect Security Code! Please try again.');
      this.enteredCode = '';
    }
  }

  constructor(private authService: AuthService, private readonly router: Router) { }

  login() {
    if (this.loginForm.invalid) {
      Object.values(this.loginForm.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }
    this.authService.login(this.loginInfo).subscribe({
      next: (res) => {
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.errorMessage = "Invalid credentials.";
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      },

    });
  }

}
