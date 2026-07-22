import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-courses',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './admin-courses.component.html',
  styleUrl: '../../teacher/students/teacher-students.component.css'
})
export class AdminCoursesComponent implements OnInit {
  private adminService = inject(AdminService);
  private fb = inject(FormBuilder);

  courses = signal<any[]>([]);
  searchQuery = signal<string>('');
  
  isModalOpen = signal<boolean>(false);
  editingCourseId = signal<number | null>(null);
  courseForm: FormGroup = this.fb.group({
    courseName: ['', [Validators.required]],
    courseCode: ['', [Validators.required]],
    instructor: ['', [Validators.required]],
    description: ['', [Validators.required]],
    duration: [10, [Validators.required, Validators.min(1)]]
  });

  filteredCourses = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.courses().filter(c => 
      c.courseName.toLowerCase().includes(query) || 
      c.courseCode.toLowerCase().includes(query) ||
      c.instructor.toLowerCase().includes(query)
    );
  });

  ngOnInit() {
    this.loadCourses();
  }

  loadCourses() {
    this.adminService.getAllCourses().subscribe({
      next: (data) => this.courses.set(data),
      error: (err) => console.error(err)
    });
  }

  openAddModal() {
    this.editingCourseId.set(null);
    this.courseForm.reset({
      courseName: '',
      courseCode: '',
      instructor: 'Prof. Jithendra Kumar',
      description: '',
      duration: 10
    });
    this.isModalOpen.set(true);
  }

  openEditModal(course: any) {
    this.editingCourseId.set(course.courseId);
    this.courseForm.patchValue({
      courseName: course.courseName,
      courseCode: course.courseCode,
      instructor: course.instructor,
      description: course.description,
      duration: course.duration
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.courseForm.invalid) return;

    const courseData = this.courseForm.value;
    const id = this.editingCourseId();

    if (id !== null) {
      this.adminService.updateCourse(id, courseData).subscribe({
        next: () => {
          this.loadCourses();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.adminService.createCourse(courseData).subscribe({
        next: () => {
          this.loadCourses();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteCourse(id: number) {
    if (confirm('Are you sure you want to delete this course?')) {
      this.adminService.deleteCourse(id).subscribe({
        next: () => this.loadCourses(),
        error: (err) => console.error(err)
      });
    }
  }
}
