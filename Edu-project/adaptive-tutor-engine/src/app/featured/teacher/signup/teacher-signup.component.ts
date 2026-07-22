import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-teacher-signup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './teacher-signup.component.html',
  styleUrl: '../../auth/login/login.component.css'
})
export class TeacherSignupComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  signupForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
    department: ['', [Validators.required]],
    phone: ['', [Validators.required]]
  }, { validators: this.passwordMatchValidator });

  showPassword = signal<boolean>(false);
  errorMessage = signal<string>('');

  togglePasswordVisibility() {
    this.showPassword.update(v => !v);
  }

  passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { 'mismatch': true };
    }
    return null;
  }

  onSubmit() {
    if (this.signupForm.valid) {
      const teacher = {
        fullName: this.signupForm.value.name,
        email: this.signupForm.value.email,
        password: this.signupForm.value.password,
        department: this.signupForm.value.department,
        phone: this.signupForm.value.phone,
        qualification: 'Master of Science'
      };

      this.authService.signupTeacher(teacher).subscribe({
        next: (response) => {
          console.log('Teacher Registration Successful', response);
          alert('Teacher Registration Successful');
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error(error);
          this.errorMessage.set(error.error?.message || 'Registration failed');
        }
      });
    } else {
      this.signupForm.markAllAsTouched();
    }
  }
}
