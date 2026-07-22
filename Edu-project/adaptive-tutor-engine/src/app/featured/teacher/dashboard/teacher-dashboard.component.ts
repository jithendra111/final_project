import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeacherCourseService } from '../../../core/services/teacher-course.service';
import { TeacherStudentService } from '../../../core/services/teacher-student.service';
import { TeacherAssignmentService } from '../../../core/services/teacher-assignment.service';
import { TeacherQuizService } from '../../../core/services/teacher-quiz.service';
import { TeacherNotificationService } from '../../../core/services/teacher-notification.service';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './teacher-dashboard.component.html',
  styleUrl: './teacher-dashboard.component.css'
})
export class TeacherDashboardComponent {
  courseService = inject(TeacherCourseService);
  studentService = inject(TeacherStudentService);
  assignmentService = inject(TeacherAssignmentService);
  quizService = inject(TeacherQuizService);
  notificationService = inject(TeacherNotificationService);

  totalStudents = computed(() => this.studentService.students().length);
  totalCourses = computed(() => this.courseService.courses().length);
  activeCoursesCount = computed(() => this.courseService.courses().length); // mock all active
  pendingAssignmentsCount = computed(() => 
    this.assignmentService.submissions().filter(sub => sub.status === 'Pending').length
  );
  
  upcomingClasses = [
    { title: 'Database Normalization Q&A', time: 'Tomorrow at 10:00 AM', course: 'Database Systems' },
    { title: 'BST & Graphs Live Coding', time: 'July 24, 02:00 PM', course: 'Data Structures & Algorithms' }
  ];

  recentActivities = [
    { type: 'submission', text: 'Amit Sharma submitted DBMS Assignment 1', date: 'Just now' },
    { type: 'announcement', text: 'Published announcement: DBMS Assignment 1 Deadline Extended', date: '1 hour ago' },
    { type: 'quiz', text: 'Created draft quiz: DSA Arrays and Lists Quiz', date: 'Yesterday' }
  ];
}
