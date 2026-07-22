import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: '../login/login.component.css'
})
export class ForgotPasswordComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  emailForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  resetForm: FormGroup = this.fb.group({
    otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    newPassword: ['', [Validators.required, Validators.minLength(6)]]
  });

  isOtpSent = signal<boolean>(false);
  isSuccess = signal<boolean>(false);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');

  sendOtp() {
    if (this.emailForm.valid) {
      this.errorMessage.set('');
      const email = this.emailForm.value.email;
      this.authService.forgotPassword(email).subscribe({
        next: (response) => {
          if (response.success) {
            this.isOtpSent.set(true);
            this.successMessage.set(response.message);
          } else {
            this.errorMessage.set(response.message);
          }
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set(err.error?.message || 'Failed to send OTP code.');
        }
      });
    } else {
      this.emailForm.markAllAsTouched();
    }
  }

  resetPassword() {
    if (this.resetForm.valid) {
      this.errorMessage.set('');
      const email = this.emailForm.value.email;
      const { otp, newPassword } = this.resetForm.value;
      this.authService.resetPassword(email, otp, newPassword).subscribe({
        next: (response) => {
          if (response.success) {
            this.isSuccess.set(true);
            alert('Password reset successfully. Please login with your new password.');
            this.router.navigate(['/login']);
          } else {
            this.errorMessage.set(response.message);
          }
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set(err.error?.message || 'Failed to reset password. Please verify the code.');
        }
      });
    } else {
      this.resetForm.markAllAsTouched();
    }
  }
}
