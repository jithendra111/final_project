import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: '../../dashboard/dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  totalStudents = signal<number>(0);
  totalTeachers = signal<number>(0);
  totalCourses = signal<number>(0);
  totalAssignments = signal<number>(0);

  isModalOpen = signal<boolean>(false);
  errorMessage = signal<string>( '');
  adminForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    phone: ['', [Validators.required]]
  });

  ngOnInit() {
    this.adminService.getAllStudents().subscribe({
      next: (data) => this.totalStudents.set(data.length),
      error: (err) => console.error('Error fetching students:', err)
    });
    this.adminService.getAllTeachers().subscribe({
      next: (data) => this.totalTeachers.set(data.length),
      error: (err) => console.error('Error fetching teachers:', err)
    });
    this.adminService.getAllCourses().subscribe({
      next: (data) => this.totalCourses.set(data.length),
      error: (err) => console.error('Error fetching courses:', err)
    });
    this.adminService.getAllAssignments().subscribe({
      next: (data) => this.totalAssignments.set(data.length),
      error: (err) => console.error('Error fetching assignments:', err)
    });
  }

  openModal() {
    this.adminForm.reset();
    this.errorMessage.set('');
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.adminForm.valid) {
      this.authService.createAdditionalAdmin(this.adminForm.value).subscribe({
        next: (response) => {
          if (response.success) {
            alert('Additional administrator successfully created!');
            this.closeModal();
          } else {
            this.errorMessage.set(response.message);
          }
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set(err.error?.message || 'Failed to create administrator.');
        }
      });
    } else {
      this.adminForm.markAllAsTouched();
    }
  }
}
