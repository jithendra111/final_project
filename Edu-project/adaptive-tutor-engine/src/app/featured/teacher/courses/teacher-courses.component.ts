import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TeacherCourseService } from '../../../core/services/teacher-course.service';
import { Course } from '../../../core/services/course.service';

@Component({
  selector: 'app-teacher-courses',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './teacher-courses.component.html',
  styleUrl: './teacher-courses.component.css'
})
export class TeacherCoursesComponent {
  courseService = inject(TeacherCourseService);

  // Filters & State
  searchQuery = signal<string>('');
  selectedCategory = signal<string>('All');
  selectedDifficulty = signal<string>('All');
  currentPage = signal<number>(1);
  pageSize = 4;

  categories = ['All', 'Computer Science', 'Information Technology', 'Data Science', 'Web Technology'];
  difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Modal State
  isModalOpen = signal<boolean>(false);
  isEditMode = signal<boolean>(false);
  currentCourseId = signal<string>('');

  // Form Fields
  courseTitle = signal<string>('');
  courseDescription = signal<string>('');
  courseCategory = signal<string>('Computer Science');
  courseDifficulty = signal<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  courseIcon = signal<string>('database');

  filteredCourses = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const cat = this.selectedCategory();
    const diff = this.selectedDifficulty();
    
    return this.courseService.courses().filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(query) || course.description.toLowerCase().includes(query);
      const matchesCategory = cat === 'All' || course.category === cat;
      const matchesDifficulty = diff === 'All' || course.difficulty === diff;
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  });

  paginatedCourses = computed(() => {
    const list = this.filteredCourses();
    const start = (this.currentPage() - 1) * this.pageSize;
    return list.slice(start, start + this.pageSize);
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredCourses().length / this.pageSize) || 1;
  });

  setCategory(cat: string) {
    this.selectedCategory.set(cat);
    this.currentPage.set(1);
  }

  setDifficulty(diff: string) {
    this.selectedDifficulty.set(diff);
    this.currentPage.set(1);
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }

  openCreateModal() {
    this.isEditMode.set(false);
    this.resetForm();
    this.isModalOpen.set(true);
  }

  openEditModal(course: Course) {
    this.isEditMode.set(true);
    this.currentCourseId.set(course.id);
    this.courseTitle.set(course.title);
    this.courseDescription.set(course.description);
    this.courseCategory.set(course.category);
    this.courseDifficulty.set(course.difficulty);
    this.courseIcon.set(course.image);
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  resetForm() {
    this.courseTitle.set('');
    this.courseDescription.set('');
    this.courseCategory.set('Computer Science');
    this.courseDifficulty.set('Beginner');
    this.courseIcon.set('database');
  }

  onSubmit() {
    if (!this.courseTitle().trim()) return;

    if (this.isEditMode()) {
      this.courseService.updateCourse(this.currentCourseId(), {
        title: this.courseTitle(),
        description: this.courseDescription(),
        category: this.courseCategory(),
        difficulty: this.courseDifficulty(),
        image: this.courseIcon()
      });
    } else {
      this.courseService.addCourse({
        title: this.courseTitle(),
        description: this.courseDescription(),
        category: this.courseCategory(),
        difficulty: this.courseDifficulty(),
        image: this.courseIcon()
      });
    }
    this.closeModal();
    this.currentPage.set(1);
  }

  deleteCourse(id: string) {
    if (confirm('Are you sure you want to delete this course? All associated lessons will be removed.')) {
      this.courseService.deleteCourse(id);
      this.currentPage.set(1);
    }
  }
}
