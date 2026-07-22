import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-setup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-setup.component.html',
  styleUrl: '../../auth/login/login.component.css'
})
export class AdminSetupComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  setupForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: this.passwordMatchValidator });

  showPassword = signal<boolean>(false);
  errorMessage = signal<string>('');

  ngOnInit() {
    this.authService.checkSetup().subscribe({
      next: (response) => {
        if (response.setupCompleted) {
          this.router.navigate(['/admin/login']);
        }
      }
    });
  }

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
    if (this.setupForm.valid) {
      const adminPayload = {
        fullName: this.setupForm.value.fullName,
        email: this.setupForm.value.email,
        phone: this.setupForm.value.phone,
        password: this.setupForm.value.password
      };

      this.authService.setupFirstAdmin(adminPayload).subscribe({
        next: (response) => {
          if (response.success) {
            alert('Administrator setup completed successfully. Please login.');
            this.router.navigate(['/admin/login']);
          } else {
            this.errorMessage.set(response.message);
          }
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set(err.error?.message || 'Setup failed. Administrator might already exist.');
        }
      });
    } else {
      this.setupForm.markAllAsTouched();
    }
  }
}
