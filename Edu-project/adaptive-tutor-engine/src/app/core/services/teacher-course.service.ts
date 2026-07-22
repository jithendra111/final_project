import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Course, Lesson } from './course.service';

@Injectable({
  providedIn: 'root'
})
export class TeacherCourseService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/courses`;
  private lessonsUrl = `${environment.apiUrl}/lessons`;

  private coursesSignal = signal<Course[]>([]);

  courses = computed(() => this.coursesSignal());

  constructor() {
    this.loadCourses();
  }

  loadCourses() {
    this.http.get<Course[]>(this.apiUrl).subscribe({
      next: (data) => this.coursesSignal.set(data),
      error: (err) => console.error('Failed to load courses', err)
    });
  }

  getCourseById(id: string): Course | undefined {
    return this.coursesSignal().find(c => c.id === id);
  }

  addCourse(newCourse: Omit<Course, 'id' | 'progress' | 'lessonsCompleted' | 'lessons' | 'totalLessons'>) {
    const payload = {
      courseName: newCourse.title,
      courseCode: newCourse.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, ''),
      instructor: 'Prof. Jithendra Kumar',
      description: newCourse.description,
      thumbnail: newCourse.image,
      duration: 10,
      category: newCourse.category,
      difficulty: newCourse.difficulty
    };

    this.http.post<any>(this.apiUrl, payload).subscribe({
      next: () => this.loadCourses(),
      error: (err) => console.error('Failed to add course', err)
    });
  }

  updateCourse(id: string, updated: Partial<Course>) {
    const course = this.getCourseById(id);
    if (!course) return;
    const dbId = (course as any).dbId;

    const payload = {
      courseName: updated.title || course.title,
      courseCode: id,
      instructor: 'Prof. Jithendra Kumar',
      description: updated.description || course.description,
      thumbnail: updated.image || course.image,
      duration: 10,
      category: updated.category || course.category,
      difficulty: updated.difficulty || course.difficulty
    };

    this.http.put<any>(`${this.apiUrl}/${dbId}`, payload).subscribe({
      next: () => this.loadCourses(),
      error: (err) => console.error('Failed to update course', err)
    });
  }

  deleteCourse(id: string) {
    const course = this.getCourseById(id);
    if (!course) return;
    const dbId = (course as any).dbId;

    this.http.delete(`${this.apiUrl}/${dbId}`, { responseType: 'text' }).subscribe({
      next: () => this.loadCourses(),
      error: (err) => console.error('Failed to delete course', err)
    });
  }

  addLesson(courseId: string, lesson: Omit<Lesson, 'id' | 'courseId' | 'completed'>) {
    const course = this.getCourseById(courseId);
    if (!course) return;
    const dbCourseId = (course as any).dbId;

    const payload = {
      lessonTitle: lesson.title,
      lessonContent: lesson.notes || lesson.description || '',
      videoUrl: lesson.videoUrl || '',
      lessonOrder: course.lessons.length + 1,
      course: { courseId: dbCourseId }
    };

    this.http.post<any>(this.lessonsUrl, payload).subscribe({
      next: () => this.loadCourses(),
      error: (err) => console.error('Failed to add lesson', err)
    });
  }

  updateLesson(courseId: string, lessonId: string, updated: Partial<Lesson>) {
    const course = this.getCourseById(courseId);
    if (!course) return;
    const lesson = course.lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    const dbLessonId = (lesson as any).dbId;

    const payload = {
      lessonTitle: updated.title || lesson.title,
      lessonContent: updated.notes || lesson.notes || lesson.description || '',
      videoUrl: updated.videoUrl || lesson.videoUrl,
      lessonOrder: (lesson as any).lessonOrder || 1,
      course: { courseId: (course as any).dbId }
    };

    this.http.put<any>(`${this.lessonsUrl}/${dbLessonId}`, payload).subscribe({
      next: () => this.loadCourses(),
      error: (err) => console.error('Failed to update lesson', err)
    });
  }

  deleteLesson(courseId: string, lessonId: string) {
    const course = this.getCourseById(courseId);
    if (!course) return;
    const lesson = course.lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    const dbLessonId = (lesson as any).dbId;

    this.http.delete(`${this.lessonsUrl}/${dbLessonId}`, { responseType: 'text' }).subscribe({
      next: () => this.loadCourses(),
      error: (err) => console.error('Failed to delete lesson', err)
    });
  }
}
