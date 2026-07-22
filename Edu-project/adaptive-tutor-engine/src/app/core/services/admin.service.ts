import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // Student CRUD
  getAllStudents(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/students`);
  }
  createStudent(student: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/students`, student);
  }
  updateStudent(id: number, student: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/students/${id}`, student);
  }
  deleteStudent(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/students/${id}`);
  }

  // Teacher CRUD
  getAllTeachers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/teachers`);
  }
  getPendingTeachers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/teachers/pending`);
  }
  approveTeacher(id: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin/teachers/${id}/approve`, {});
  }
  rejectTeacher(id: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin/teachers/${id}/reject`, {});
  }
  createTeacher(teacher: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/teachers`, teacher);
  }
  updateTeacher(id: number, teacher: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/teachers/${id}`, teacher);
  }
  deleteTeacher(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/teachers/${id}`);
  }

  // Course CRUD
  getAllCourses(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/courses`);
  }
  createCourse(course: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/courses`, course);
  }
  updateCourse(id: number, course: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/courses/${id}`, course);
  }
  deleteCourse(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/courses/${id}`);
  }

  // Lesson CRUD
  getAllLessons(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/lessons`);
  }
  createLesson(lesson: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/lessons`, lesson);
  }
  updateLesson(id: number, lesson: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/lessons/${id}`, lesson);
  }
  deleteLesson(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/lessons/${id}`);
  }

  // Assignment CRUD
  getAllAssignments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/assignments`);
  }
  createAssignment(assignment: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/assignments`, assignment);
  }
  updateAssignment(id: number, assignment: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/assignments/${id}`, assignment);
  }
  deleteAssignment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/assignments/${id}`);
  }

  // Quiz CRUD
  getAllQuizzes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/quizzes`);
  }
  createQuiz(quiz: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/quizzes`, quiz);
  }
  updateQuiz(id: number, quiz: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/quizzes/${id}`, quiz);
  }
  deleteQuiz(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/quizzes/${id}`);
  }
}
