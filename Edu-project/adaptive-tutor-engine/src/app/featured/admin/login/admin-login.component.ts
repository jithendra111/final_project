import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: '../../auth/login/login.component.css'
})
export class AdminLoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false]
  });

  showPassword = signal<boolean>(false);
  errorMessage = signal<string>('');

  togglePasswordVisibility() {
    this.showPassword.update(v => !v);
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    this.authService.login(email, password, 'admin').subscribe({
      next: (response) => {
        if (response.success) {
          alert('Admin Login Successful');
          const user = this.authService.currentUser();
          if (user?.role === 'Admin') {
            this.router.navigate(['/admin/dashboard']);
          } else if (user?.role === 'Teacher') {
            this.router.navigate(['/teacher/dashboard']);
          } else {
            this.router.navigate(['/dashboard']);
          }
        } else {
          this.errorMessage.set(response.message);
        }
      },
      error: (error) => {
        console.error(error);
        this.errorMessage.set(error.error?.message || 'Invalid email or password.');
      }
    });
  }
}
