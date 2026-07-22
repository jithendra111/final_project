import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-teachers',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './admin-teachers.component.html',
  styleUrl: '../../teacher/students/teacher-students.component.css'
})
export class AdminTeachersComponent implements OnInit {
  private adminService = inject(AdminService);
  private fb = inject(FormBuilder);

  teachers = signal<any[]>([]);
  pendingTeachers = signal<any[]>([]);
  searchQuery = signal<string>('');
  
  isModalOpen = signal<boolean>(false);
  editingTeacherId = signal<number | null>(null);
  teacherForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['teacher123', [Validators.required]],
    phone: ['+91 99999 88888', [Validators.required]],
    department: ['Computer Science', [Validators.required]],
    qualification: ['Master of Computer Science', [Validators.required]]
  });

  filteredTeachers = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.teachers()
      .filter(t => t.status !== 'PENDING')
      .filter(t => 
        t.fullName.toLowerCase().includes(query) || 
        t.email.toLowerCase().includes(query) ||
        t.department.toLowerCase().includes(query)
      );
  });

  ngOnInit() {
    this.loadTeachers();
    this.loadPendingTeachers();
  }

  loadTeachers() {
    this.adminService.getAllTeachers().subscribe({
      next: (data) => this.teachers.set(data),
      error: (err) => console.error(err)
    });
  }

  loadPendingTeachers() {
    this.adminService.getPendingTeachers().subscribe({
      next: (data) => this.pendingTeachers.set(data),
      error: (err) => console.error(err)
    });
  }

  approveTeacher(id: number) {
    this.adminService.approveTeacher(id).subscribe({
      next: () => {
        alert('Teacher registration approved!');
        this.loadTeachers();
        this.loadPendingTeachers();
      },
      error: (err) => console.error(err)
    });
  }

  rejectTeacher(id: number) {
    if (confirm('Are you sure you want to reject this teacher registration?')) {
      this.adminService.rejectTeacher(id).subscribe({
        next: () => {
          this.loadTeachers();
          this.loadPendingTeachers();
        },
        error: (err) => console.error(err)
      });
    }
  }

  openAddModal() {
    this.editingTeacherId.set(null);
    this.teacherForm.reset({
      fullName: '',
      email: '',
      password: '',
      phone: '+91 99999 88888',
      department: 'Computer Science',
      qualification: 'Master of Computer Science'
    });
    this.isModalOpen.set(true);
  }

  openEditModal(teacher: any) {
    this.editingTeacherId.set(teacher.teacherId);
    this.teacherForm.patchValue({
      fullName: teacher.fullName,
      email: teacher.email,
      password: teacher.password || '',
      phone: teacher.phone,
      department: teacher.department,
      qualification: teacher.qualification
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.teacherForm.invalid) return;

    const teacherData = this.teacherForm.value;
    const id = this.editingTeacherId();

    if (id !== null) {
      this.adminService.updateTeacher(id, teacherData).subscribe({
        next: () => {
          this.loadTeachers();
          this.loadPendingTeachers();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.adminService.createTeacher(teacherData).subscribe({
        next: () => {
          this.loadTeachers();
          this.loadPendingTeachers();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteTeacher(id: number) {
    if (confirm('Are you sure you want to delete this teacher?')) {
      this.adminService.deleteTeacher(id).subscribe({
        next: () => {
          this.loadTeachers();
          this.loadPendingTeachers();
        },
        error: (err) => console.error(err)
      });
    }
  }
}
