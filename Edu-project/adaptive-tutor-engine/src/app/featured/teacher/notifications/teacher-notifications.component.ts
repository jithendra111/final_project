import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TeacherNotificationService, Announcement } from '../../../core/services/teacher-notification.service';
import { TeacherCourseService } from '../../../core/services/teacher-course.service';

@Component({
  selector: 'app-teacher-notifications',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './teacher-notifications.component.html',
  styleUrl: './teacher-notifications.component.css'
})
export class TeacherNotificationsComponent {
  notifService = inject(TeacherNotificationService);
  courseService = inject(TeacherCourseService);

  // Form Fields
  annTitle = signal<string>('');
  annMessage = signal<string>('');
  annCourseType = signal<string>('All'); // 'All' or course title

  // Success indicator
  successMessage = signal<string>('');

  onSendAnnouncement() {
    const title = this.annTitle().trim();
    const message = this.annMessage().trim();
    if (!title || !message) return;

    let target = 'All Students';
    if (this.annCourseType() !== 'All') {
      const course = this.courseService.getCourseById(this.annCourseType());
      target = course ? course.title : 'Database Systems';
    }

    this.notifService.sendAnnouncement({
      title,
      message,
      targetCourseTitle: target,
      type: this.annCourseType() as any
    });

    // Reset Form
    this.annTitle.set('');
    this.annMessage.set('');
    this.annCourseType.set('All');

    // Show indicator
    this.successMessage.set('Announcement broadcasted successfully to all target students.');
    setTimeout(() => this.successMessage.set(''), 4000);
  }
}
