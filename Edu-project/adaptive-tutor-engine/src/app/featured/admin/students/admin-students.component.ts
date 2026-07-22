import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-students',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './admin-students.component.html',
  styleUrl: '../../teacher/students/teacher-students.component.css'
})
export class AdminStudentsComponent implements OnInit {
  private adminService = inject(AdminService);
  private fb = inject(FormBuilder);

  students = signal<any[]>([]);
  searchQuery = signal<string>('');
  
  isModalOpen = signal<boolean>(false);
  editingStudentId = signal<number | null>(null);
  studentForm: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['student123', [Validators.required]],
    phone: ['+91 98765 43210', [Validators.required]],
    batch: ['Batch 2026', [Validators.required]]
  });

  filteredStudents = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.students().filter(s => 
      s.fullName.toLowerCase().includes(query) || 
      s.email.toLowerCase().includes(query)
    );
  });

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.adminService.getAllStudents().subscribe({
      next: (data) => this.students.set(data),
      error: (err) => console.error(err)
    });
  }

  openAddModal() {
    this.editingStudentId.set(null);
    this.studentForm.reset({
      fullName: '',
      email: '',
      password: 'student123',
      phone: '+91 98765 43210',
      batch: 'Batch 2026'
    });
    this.isModalOpen.set(true);
  }

  openEditModal(student: any) {
    this.editingStudentId.set(student.studentId);
    this.studentForm.patchValue({
      fullName: student.fullName,
      email: student.email,
      password: student.password || 'student123',
      phone: student.phone,
      batch: student.batch
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.studentForm.invalid) return;

    const studentData = this.studentForm.value;
    const id = this.editingStudentId();

    if (id !== null) {
      this.adminService.updateStudent(id, studentData).subscribe({
        next: () => {
          this.loadStudents();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.adminService.createStudent(studentData).subscribe({
        next: () => {
          this.loadStudents();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.adminService.deleteStudent(id).subscribe({
        next: () => this.loadStudents(),
        error: (err) => console.error(err)
      });
    }
  }
}
