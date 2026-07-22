import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-assignments',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './admin-assignments.component.html',
  styleUrl: '../../teacher/students/teacher-students.component.css'
})
export class AdminAssignmentsComponent implements OnInit {
  private adminService = inject(AdminService);
  private fb = inject(FormBuilder);

  assignments = signal<any[]>([]);
  courses = signal<any[]>([]);
  searchQuery = signal<string>('');
  
  isModalOpen = signal<boolean>(false);
  editingAssignmentId = signal<number | null>(null);
  assignmentForm: FormGroup = this.fb.group({
    title: ['', [Validators.required]],
    description: ['', [Validators.required]],
    dueDate: ['', [Validators.required]],
    totalMarks: [100, [Validators.required, Validators.min(1)]],
    courseId: ['', [Validators.required]]
  });

  filteredAssignments = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.assignments().filter(a => 
      a.title.toLowerCase().includes(query) || 
      (a.course && a.course.courseName.toLowerCase().includes(query))
    );
  });

  ngOnInit() {
    this.loadAssignments();
    this.loadCourses();
  }

  loadAssignments() {
    this.adminService.getAllAssignments().subscribe({
      next: (data) => this.assignments.set(data),
      error: (err) => console.error(err)
    });
  }

  loadCourses() {
    this.adminService.getAllCourses().subscribe({
      next: (data) => this.courses.set(data),
      error: (err) => console.error(err)
    });
  }

  openAddModal() {
    this.editingAssignmentId.set(null);
    this.assignmentForm.reset({
      title: '',
      description: '',
      dueDate: '2026-07-31',
      totalMarks: 100,
      courseId: this.courses().length > 0 ? this.courses()[0].courseId : ''
    });
    this.isModalOpen.set(true);
  }

  openEditModal(assignment: any) {
    this.editingAssignmentId.set(assignment.assignmentId);
    this.assignmentForm.patchValue({
      title: assignment.title,
      description: assignment.description,
      dueDate: assignment.dueDate,
      totalMarks: assignment.totalMarks,
      courseId: assignment.course ? assignment.course.courseId : ''
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.assignmentForm.invalid) return;

    const formVal = this.assignmentForm.value;
    const selectedCourse = this.courses().find(c => c.courseId === +formVal.courseId);

    const assignmentData = {
      title: formVal.title,
      description: formVal.description,
      dueDate: formVal.dueDate,
      totalMarks: formVal.totalMarks,
      course: selectedCourse
    };

    const id = this.editingAssignmentId();

    if (id !== null) {
      this.adminService.updateAssignment(id, assignmentData).subscribe({
        next: () => {
          this.loadAssignments();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.adminService.createAssignment(assignmentData).subscribe({
        next: () => {
          this.loadAssignments();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteAssignment(id: number) {
    if (confirm('Are you sure you want to delete this assignment?')) {
      this.adminService.deleteAssignment(id).subscribe({
        next: () => this.loadAssignments(),
        error: (err) => console.error(err)
      });
    }
  }
}
