import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-lessons',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './admin-lessons.component.html',
  styleUrl: '../../teacher/students/teacher-students.component.css'
})
export class AdminLessonsComponent implements OnInit {
  private adminService = inject(AdminService);
  private fb = inject(FormBuilder);

  lessons = signal<any[]>([]);
  courses = signal<any[]>([]);
  searchQuery = signal<string>('');
  
  isModalOpen = signal<boolean>(false);
  editingLessonId = signal<number | null>(null);
  lessonForm: FormGroup = this.fb.group({
    lessonTitle: ['', [Validators.required]],
    lessonContent: ['', [Validators.required]],
    videoUrl: ['https://www.w3schools.com/html/mov_bbb.mp4', [Validators.required]],
    lessonOrder: [1, [Validators.required, Validators.min(1)]],
    courseId: ['', [Validators.required]]
  });

  filteredLessons = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.lessons().filter(l => 
      l.lessonTitle.toLowerCase().includes(query) || 
      (l.course && l.course.courseName.toLowerCase().includes(query))
    );
  });

  ngOnInit() {
    this.loadLessons();
    this.loadCourses();
  }

  loadLessons() {
    this.adminService.getAllLessons().subscribe({
      next: (data) => this.lessons.set(data),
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
    this.editingLessonId.set(null);
    this.lessonForm.reset({
      lessonTitle: '',
      lessonContent: '',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      lessonOrder: this.lessons().length + 1,
      courseId: this.courses().length > 0 ? this.courses()[0].courseId : ''
    });
    this.isModalOpen.set(true);
  }

  openEditModal(lesson: any) {
    this.editingLessonId.set(lesson.lessonId);
    this.lessonForm.patchValue({
      lessonTitle: lesson.lessonTitle,
      lessonContent: lesson.lessonContent,
      videoUrl: lesson.videoUrl,
      lessonOrder: lesson.lessonOrder,
      courseId: lesson.course ? lesson.course.courseId : ''
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.lessonForm.invalid) return;

    const formVal = this.lessonForm.value;
    const selectedCourse = this.courses().find(c => c.courseId === +formVal.courseId);
    
    const lessonData = {
      lessonTitle: formVal.lessonTitle,
      lessonContent: formVal.lessonContent,
      videoUrl: formVal.videoUrl,
      lessonOrder: formVal.lessonOrder,
      course: selectedCourse
    };

    const id = this.editingLessonId();

    if (id !== null) {
      this.adminService.updateLesson(id, lessonData).subscribe({
        next: () => {
          this.loadLessons();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.adminService.createLesson(lessonData).subscribe({
        next: () => {
          this.loadLessons();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteLesson(id: number) {
    if (confirm('Are you sure you want to delete this lesson?')) {
      this.adminService.deleteLesson(id).subscribe({
        next: () => this.loadLessons(),
        error: (err) => console.error(err)
      });
    }
  }
}
