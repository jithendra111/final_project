import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  description: string;
  dueDate: string;
  totalMarks: number;
  submissionsCount: number;
}

export interface Submission {
  id: string;
  assignmentId: string;
  assignmentTitle: string;
  studentId: string;
  studentName: string;
  submissionDate: string;
  attachmentName: string;
  grade: string;
  feedback: string;
  status: 'Pending' | 'Graded';
}

@Injectable({
  providedIn: 'root'
})
export class TeacherAssignmentService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  private assignmentsSignal = signal<Assignment[]>([]);
  private submissionsSignal = signal<Submission[]>([]);

  assignments = computed(() => this.assignmentsSignal());
  submissions = computed(() => this.submissionsSignal());

  constructor() {
    this.loadAssignments();
    this.loadSubmissions();
  }

  loadAssignments() {
    this.http.get<Assignment[]>(`${this.apiUrl}/assignments`).subscribe({
      next: (data) => this.assignmentsSignal.set(data),
      error: (err) => console.error('Failed to load assignments', err)
    });
  }

  loadSubmissions() {
    this.http.get<Submission[]>(`${this.apiUrl}/submissions`).subscribe({
      next: (data) => this.submissionsSignal.set(data),
      error: (err) => console.error('Failed to load submissions', err)
    });
  }

  getAssignmentById(id: string): Assignment | undefined {
    return this.assignmentsSignal().find(a => a.id.toString() === id.toString());
  }

  addAssignment(newAssign: Omit<Assignment, 'id' | 'submissionsCount'>) {
    this.http.post<Assignment>(`${this.apiUrl}/assignments`, newAssign).subscribe({
      next: () => {
        this.loadAssignments();
      },
      error: (err) => console.error('Failed to add assignment', err)
    });
  }

  updateAssignment(id: string, updated: Partial<Assignment>) {
    this.http.put<Assignment>(`${this.apiUrl}/assignments/${id}`, updated).subscribe({
      next: () => {
        this.loadAssignments();
      },
      error: (err) => console.error('Failed to update assignment', err)
    });
  }

  deleteAssignment(id: string) {
    this.http.delete(`${this.apiUrl}/assignments/${id}`, { responseType: 'text' }).subscribe({
      next: () => {
        this.loadAssignments();
        this.loadSubmissions();
      },
      error: (err) => console.error('Failed to delete assignment', err)
    });
  }

  gradeSubmission(submissionId: string, grade: string, feedback: string) {
    const payload = { grade, feedback };
    this.http.put<Submission>(`${this.apiUrl}/submissions/${submissionId}/grade`, payload).subscribe({
      next: () => {
        this.loadSubmissions();
      },
      error: (err) => console.error('Failed to grade submission', err)
    });
  }
}
