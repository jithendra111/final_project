import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TeacherCourseService } from '../../../core/services/teacher-course.service';
import { Course, Lesson } from '../../../core/services/course.service';

@Component({
  selector: 'app-teacher-lessons',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './teacher-lessons.component.html',
  styleUrl: './teacher-lessons.component.css'
})
export class TeacherLessonsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  courseService = inject(TeacherCourseService);

  selectedCourseId = signal<string>('');

  // active lessons list based on selection
  lessonsList = computed(() => {
    const cid = this.selectedCourseId();
    if (!cid) return [];
    const course = this.courseService.getCourseById(cid);
    return course ? course.lessons : [];
  });

  // Modal State
  isModalOpen = signal<boolean>(false);
  isEditMode = signal<boolean>(false);
  currentLessonId = signal<string>('');

  // Form Fields
  lessonTitle = signal<string>('');
  lessonDuration = signal<string>('');
  lessonDescription = signal<string>('');
  lessonNotes = signal<string>('');
  lessonVideoUrl = signal<string>('assets/videos/mock_video.mp4');

  // Simulated File Uploads Metadata
  pdfFileName = signal<string>('');
  videoFileName = signal<string>('');
  notesFileName = signal<string>('');

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const cid = params['courseId'];
      if (cid) {
        this.selectedCourseId.set(cid);
      } else if (this.courseService.courses().length > 0) {
        this.selectedCourseId.set(this.courseService.courses()[0].id);
      }
    });
  }

  onCourseChange(cid: string) {
    this.selectedCourseId.set(cid);
  }

  openCreateModal() {
    this.isEditMode.set(false);
    this.resetForm();
    this.isModalOpen.set(true);
  }

  openEditModal(lesson: Lesson) {
    this.isEditMode.set(true);
    this.currentLessonId.set(lesson.id);
    this.lessonTitle.set(lesson.title);
    this.lessonDuration.set(lesson.duration);
    this.lessonDescription.set(lesson.description);
    this.lessonNotes.set(lesson.notes || '');
    this.lessonVideoUrl.set(lesson.videoUrl || '');
    
    // Fill mockup files
    const pdf = lesson.resources.find(r => r.type === 'PDF');
    this.pdfFileName.set(pdf ? pdf.name : '');
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  resetForm() {
    this.lessonTitle.set('');
    this.lessonDuration.set('');
    this.lessonDescription.set('');
    this.lessonNotes.set('');
    this.lessonVideoUrl.set('assets/videos/mock_video.mp4');
    this.pdfFileName.set('');
    this.videoFileName.set('');
    this.notesFileName.set('');
  }

  // Simulate file selectors
  triggerFileSelect(type: 'pdf' | 'video' | 'notes') {
    if (type === 'pdf') {
      this.pdfFileName.set('uploaded_lecture_document.pdf');
    } else if (type === 'video') {
      this.videoFileName.set('uploaded_lecture_video.mp4');
      this.lessonVideoUrl.set('assets/videos/uploaded_lecture_video.mp4');
    } else {
      this.notesFileName.set('lecture_notes_handout.txt');
    }
  }

  onSubmit() {
    if (!this.lessonTitle().trim()) return;

    const resources = [];
    if (this.pdfFileName()) {
      resources.push({ name: this.pdfFileName(), type: 'PDF', action: 'View' });
    }
    if (this.notesFileName()) {
      resources.push({ name: this.notesFileName(), type: 'Open', action: 'Open' });
    }

    if (this.isEditMode()) {
      this.courseService.updateLesson(this.selectedCourseId(), this.currentLessonId(), {
        title: this.lessonTitle(),
        duration: this.lessonDuration() || '15 mins',
        description: this.lessonDescription(),
        notes: this.lessonNotes(),
        videoUrl: this.lessonVideoUrl(),
        resources
      });
    } else {
      this.courseService.addLesson(this.selectedCourseId(), {
        title: this.lessonTitle(),
        duration: this.lessonDuration() || '15 mins',
        description: this.lessonDescription(),
        notes: this.lessonNotes(),
        videoUrl: this.lessonVideoUrl(),
        resources
      });
    }
    this.closeModal();
  }

  deleteLesson(lessonId: string) {
    if (confirm('Are you sure you want to delete this lesson?')) {
      this.courseService.deleteLesson(this.selectedCourseId(), lessonId);
    }
  }
}
