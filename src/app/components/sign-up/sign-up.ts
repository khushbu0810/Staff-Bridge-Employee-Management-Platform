import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../services/authService';
import {Router, RouterLink} from '@angular/router';
import {FormsModule, NgForm} from '@angular/forms';
import {User} from '../../models/User.model';

@Component({
  selector: 'app-sign-up',
  imports: [CommonModule, FormsModule, RouterLink],
  standalone:true,
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp implements OnInit {
  formSubmitted = false;
  successMessage = '';
  errorMessage = '';
  confirmPassword = '';
  expectedOtp = '';
  submittedOtp = '';
  userEmail = "";
  userid: number | undefined;
  user: User = {
    username: '',
    email: '',
    password: '',
    phoneNumber: '',
    userRole: 'User',
    accountStatus: false
  };

  constructor(private readonly authService: AuthService,private cdr:ChangeDetectorRef, private readonly router: Router) { }

  ngOnInit(): void {
    this.formSubmitted = false;
  }

  register(form: NgForm) {
    if (this.user.userRole === 'Admin' && !this.isAdminVerified) {
      this.errorMessage = 'Security code required to register as Admin.';
      return;
    }

    if (form.invalid) {
      Object.values(form.controls).forEach(control => {
        control.markAsTouched();
        this.successMessage="";
        this.errorMessage = "All fields are required.";
      });
      return;
    }

    const passwordRegex =/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(this.user.password)) {
      this.successMessage="";
      this.errorMessage ="Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.";
      return;
    }
    if (this.user.password !== this.confirmPassword) {
      this.successMessage="";
      this.errorMessage = "Passwords do not match.";
      return;
    }
    this.authService.register(this.user).subscribe({
      next: (res) => {
        this.userEmail = res.email;
        this.userid = res.userId;
        this.authService.otp(this.userEmail).subscribe({
          next: (otpData: string) => {
            this.expectedOtp = otpData;
            console.log(otpData);
            this.formSubmitted = true;
            this.cdr.detectChanges();
          },
          error: () => {
            this.successMessage="";
            this.errorMessage = "Failed to send OTP.";

          }
        });
      },
      error: () => {
        this.successMessage="";
        this.errorMessage = 'Registration failed. Please try again.';
      }
    });

  }
  resendOTP() {
    this.authService.otp(this.userEmail).subscribe({
      next: (otpData: string) => {
        this.expectedOtp = otpData;
        console.log(otpData);
      },
      error: () => {
        this.successMessage="";
        this.errorMessage = "Failed to send OTP.";
      }
    });
  }
  verifyOtp() {
    if (String(this.submittedOtp).trim() === String(this.expectedOtp).trim()) {
      this.successMessage = "OTP verified successfully!";
      this.authService.otpVerified(this.userid).subscribe((res) => {
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      });
    } else {
      this.successMessage="";
      this.errorMessage = "Invalid OTP. Please try again.";
    }
  }



  enteredCode: string = '';
  isPopupVisible: boolean = false;
  isAdminVerified:boolean=false;

  onRoleChange(event: Event): void {
    const selectedRole = (event.target as HTMLSelectElement).value;
    if (selectedRole === 'Admin') {
      this.isPopupVisible = true;
      this.isAdminVerified=false;
    }else{
      this.isAdminVerified=false;
    }
  }

  closePopup(): void {
    this.isPopupVisible = false;
    this.enteredCode = '';
  }

  verifySecurityCode(): void {
    const correctCode = '1111';
    if (this.enteredCode === correctCode) {
      this.user.userRole = 'Admin';
      this.isAdminVerified=true;
      this.isPopupVisible = false;
    } else {
      alert('Incorrect Security Code!');
      this.isAdminVerified=false;
    }
      this.enteredCode = '';
  }

}
