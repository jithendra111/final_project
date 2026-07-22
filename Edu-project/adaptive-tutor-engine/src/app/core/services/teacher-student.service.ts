import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface StudentProgress {
  courseId: string;
  courseTitle: string;
  progress: number;
  grade: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  coursesEnrolledCount: number;
  attendancePercent: number;
  averageGrade: string;
  progressList: StudentProgress[];
}

@Injectable({
  providedIn: 'root'
})
export class TeacherStudentService {
  private http = inject(HttpClient);
  private studentsSignal = signal<Student[]>([]);

  students = computed(() => this.studentsSignal());

  constructor() {
    this.loadStudents();
  }

  loadStudents() {
    this.http.get<any[]>(`${environment.apiUrl}/students`).subscribe({
      next: (studentData) => {
        this.http.get<any[]>(`${environment.apiUrl}/progress`).subscribe({
          next: (progressData) => {
            const mapped = studentData.map(s => {
              const studentProgress = progressData.filter(p => p.student && p.student.studentId === s.studentId);
              const progressList: StudentProgress[] = studentProgress.map(p => ({
                courseId: p.course ? p.course.courseCode : '',
                courseTitle: p.course ? p.course.courseName : '',
                progress: p.progressPercentage || 0,
                grade: p.status || 'In Progress'
              }));

              return {
                id: s.studentId.toString(),
                name: s.fullName,
                email: s.email,
                phone: s.phone || '',
                joinDate: 'July 2026',
                coursesEnrolledCount: progressList.length,
                attendancePercent: 92,
                averageGrade: progressList.length > 0 ? 'A' : '—',
                progressList
              };
            });
            this.studentsSignal.set(mapped);
          },
          error: () => {
            // Fallback if no progress exists
            const mapped = studentData.map(s => ({
              id: s.studentId.toString(),
              name: s.fullName,
              email: s.email,
              phone: s.phone || '',
              joinDate: 'July 2026',
              coursesEnrolledCount: 0,
              attendancePercent: 92,
              averageGrade: '—',
              progressList: []
            }));
            this.studentsSignal.set(mapped);
          }
        });
      },
      error: (err) => console.error('Failed to load students', err)
    });
  }

  getStudentById(id: string): Student | undefined {
    return this.studentsSignal().find(s => s.id === id);
  }

  updateAttendance(id: string, newPercent: number) {
    this.studentsSignal.update(list =>
      list.map(s => (s.id === id ? { ...s, attendancePercent: newPercent } : s))
    );
  }
}
