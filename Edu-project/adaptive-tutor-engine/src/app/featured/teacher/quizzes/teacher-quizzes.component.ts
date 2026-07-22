import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TeacherQuizService, TeacherQuiz } from '../../../core/services/teacher-quiz.service';
import { TeacherCourseService } from '../../../core/services/teacher-course.service';
import { Question } from '../../../core/services/quiz.service';

@Component({
  selector: 'app-teacher-quizzes',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './teacher-quizzes.component.html',
  styleUrl: './teacher-quizzes.component.css'
})
export class TeacherQuizzesComponent {
  quizService = inject(TeacherQuizService);
  courseService = inject(TeacherCourseService);

  selectedCourseId = signal<string>('all');
  searchQuery = signal<string>('');

  // Selected Quiz to manage its questions
  selectedQuiz = signal<TeacherQuiz | null>(null);

  // Modals controls
  isQuizModalOpen = signal<boolean>(false);
  isQuestionModalOpen = signal<boolean>(false);

  // Form Fields: Create Quiz
  quizTitle = signal<string>('');
  quizCourseId = signal<string>('');
  quizTimeLimit = signal<number>(15);

  // Form Fields: Add Question
  questionText = signal<string>('');
  optA = signal<string>('');
  optB = signal<string>('');
  optC = signal<string>('');
  optD = signal<string>('');
  correctOptionIdx = signal<number>(0);

  filteredQuizzes = computed(() => {
    const list = this.quizService.quizzes();
    const query = this.searchQuery().toLowerCase().trim();
    const cid = this.selectedCourseId();

    return list.filter(q => {
      const matchesSearch = q.title.toLowerCase().includes(query) || q.courseTitle.toLowerCase().includes(query);
      const matchesCourse = cid === 'all' || q.courseId === cid;
      return matchesSearch && matchesCourse;
    });
  });

  openQuizModal() {
    this.quizTitle.set('');
    this.quizTimeLimit.set(15);
    if (this.courseService.courses().length > 0) {
      this.quizCourseId.set(this.courseService.courses()[0].id);
    }
    this.isQuizModalOpen.set(true);
  }

  closeQuizModal() {
    this.isQuizModalOpen.set(false);
  }

  onQuizSubmit() {
    if (!this.quizTitle().trim() || !this.quizCourseId()) return;

    const course = this.courseService.getCourseById(this.quizCourseId());
    const courseTitle = course ? course.title : 'Database Systems';

    this.quizService.addQuiz({
      title: this.quizTitle(),
      courseId: this.quizCourseId(),
      courseTitle,
      timeLimitMinutes: this.quizTimeLimit()
    });

    this.closeQuizModal();
  }

  togglePublish(id: string) {
    this.quizService.togglePublish(id);
    // Refresh selected quiz details if open
    const current = this.selectedQuiz();
    if (current && current.id === id) {
      const updated = this.quizService.getQuizById(id);
      if (updated) this.selectedQuiz.set(updated);
    }
  }

  deleteQuiz(id: string) {
    if (confirm('Are you sure you want to delete this quiz?')) {
      this.quizService.deleteQuiz(id);
      if (this.selectedQuiz()?.id === id) {
        this.selectedQuiz.set(null);
      }
    }
  }

  manageQuestions(quiz: TeacherQuiz) {
    this.selectedQuiz.set(quiz);
  }

  closeQuestionsPanel() {
    this.selectedQuiz.set(null);
  }

  openQuestionModal() {
    this.questionText.set('');
    this.optA.set('');
    this.optB.set('');
    this.optC.set('');
    this.optD.set('');
    this.correctOptionIdx.set(0);
    this.isQuestionModalOpen.set(true);
  }

  closeQuestionModal() {
    this.isQuestionModalOpen.set(false);
  }

  onQuestionSubmit() {
    const text = this.questionText().trim();
    const a = this.optA().trim();
    const b = this.optB().trim();
    const c = this.optC().trim();
    const d = this.optD().trim();
    const quiz = this.selectedQuiz();

    if (!text || !a || !b || !c || !d || !quiz) return;

    const options = [a, b, c, d];

    this.quizService.addQuestion(quiz.id, {
      text,
      options,
      correctAnswerIndex: Number(this.correctOptionIdx())
    });

    // Refresh selected quiz local state
    const updated = this.quizService.getQuizById(quiz.id);
    if (updated) {
      this.selectedQuiz.set(updated);
    }

    this.closeQuestionModal();
  }

  deleteQuestion(questionId: number) {
    const quiz = this.selectedQuiz();
    if (quiz && confirm('Are you sure you want to delete this question?')) {
      this.quizService.deleteQuestion(quiz.id, questionId);
      // Refresh selected quiz
      const updated = this.quizService.getQuizById(quiz.id);
      if (updated) {
        this.selectedQuiz.set(updated);
      }
    }
  }
}
