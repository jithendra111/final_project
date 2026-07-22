import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TeacherAssignmentService, Assignment, Submission } from '../../../core/services/teacher-assignment.service';
import { TeacherCourseService } from '../../../core/services/teacher-course.service';

@Component({
  selector: 'app-teacher-assignments',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './teacher-assignments.component.html',
  styleUrl: './teacher-assignments.component.css'
})
export class TeacherAssignmentsComponent {
  assignmentService = inject(TeacherAssignmentService);
  courseService = inject(TeacherCourseService);

  // Tabs: 'Assignments' | 'Submissions'
  activeTab = signal<string>('Assignments');
  selectedCourseId = signal<string>('all');

  // Modal control
  isCreateModalOpen = signal<boolean>(false);
  isGradeModalOpen = signal<boolean>(false);

  // Form Fields: Create Assignment
  assignTitle = signal<string>('');
  assignCourseId = signal<string>('');
  assignDescription = signal<string>('');
  assignDueDate = signal<string>('');
  assignTotalMarks = signal<number>(100);

  // Form Fields: Grading
  selectedSubmission = signal<Submission | null>(null);
  gradeVal = signal<string>('');
  feedbackVal = signal<string>('');

  filteredAssignments = computed(() => {
    const list = this.assignmentService.assignments();
    const cid = this.selectedCourseId();
    if (cid === 'all') return list;
    return list.filter(a => a.courseId === cid);
  });

  filteredSubmissions = computed(() => {
    const list = this.assignmentService.submissions();
    const cid = this.selectedCourseId();
    if (cid === 'all') return list;
    return list.filter(s => s.assignmentId === cid || s.assignmentId.startsWith(cid) || s.id === cid); // simple mock match
  });

  setTab(tab: string) {
    this.activeTab.set(tab);
  }

  openCreateModal() {
    this.assignTitle.set('');
    this.assignDescription.set('');
    this.assignDueDate.set('');
    this.assignTotalMarks.set(100);
    if (this.courseService.courses().length > 0) {
      this.assignCourseId.set(this.courseService.courses()[0].id);
    }
    this.isCreateModalOpen.set(true);
  }

  closeCreateModal() {
    this.isCreateModalOpen.set(false);
  }

  onCreateSubmit() {
    if (!this.assignTitle().trim() || !this.assignCourseId()) return;

    const course = this.courseService.getCourseById(this.assignCourseId());
    const courseTitle = course ? course.title : 'Database Systems';

    this.assignmentService.addAssignment({
      title: this.assignTitle(),
      courseId: this.assignCourseId(),
      courseTitle,
      description: this.assignDescription(),
      dueDate: this.assignDueDate() || '2026-07-30',
      totalMarks: this.assignTotalMarks()
    });

    this.closeCreateModal();
  }

  openGradeModal(sub: Submission) {
    this.selectedSubmission.set(sub);
    this.gradeVal.set(sub.grade || '');
    this.feedbackVal.set(sub.feedback || '');
    this.isGradeModalOpen.set(true);
  }

  closeGradeModal() {
    this.isGradeModalOpen.set(false);
    this.selectedSubmission.set(null);
  }

  onGradeSubmit() {
    const sub = this.selectedSubmission();
    if (sub) {
      this.assignmentService.gradeSubmission(sub.id, this.gradeVal(), this.feedbackVal());
      this.closeGradeModal();
    }
  }

  deleteAssignment(id: string) {
    if (confirm('Are you sure you want to delete this assignment?')) {
      this.assignmentService.deleteAssignment(id);
    }
  }
}
