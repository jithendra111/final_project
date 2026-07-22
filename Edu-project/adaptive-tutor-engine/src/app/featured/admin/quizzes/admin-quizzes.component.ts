import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-quizzes',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './admin-quizzes.component.html',
  styleUrl: '../../teacher/students/teacher-students.component.css'
})
export class AdminQuizzesComponent implements OnInit {
  private adminService = inject(AdminService);
  private fb = inject(FormBuilder);

  quizzes = signal<any[]>([]);
  lessons = signal<any[]>([]);
  searchQuery = signal<string>('');
  
  isModalOpen = signal<boolean>(false);
  editingQuizId = signal<number | null>(null);
  quizForm: FormGroup = this.fb.group({
    question: ['', [Validators.required]],
    optionA: ['', [Validators.required]],
    optionB: ['', [Validators.required]],
    optionC: ['', [Validators.required]],
    optionD: ['', [Validators.required]],
    correctAnswer: ['', [Validators.required]],
    marks: [10, [Validators.required, Validators.min(1)]],
    lessonId: ['', [Validators.required]]
  });

  filteredQuizzes = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.quizzes().filter(q => 
      q.question.toLowerCase().includes(query) || 
      (q.lesson && q.lesson.lessonTitle.toLowerCase().includes(query))
    );
  });

  ngOnInit() {
    this.loadQuizzes();
    this.loadLessons();
  }

  loadQuizzes() {
    this.adminService.getAllQuizzes().subscribe({
      next: (data) => this.quizzes.set(data),
      error: (err) => console.error(err)
    });
  }

  loadLessons() {
    this.adminService.getAllLessons().subscribe({
      next: (data) => this.lessons.set(data),
      error: (err) => console.error(err)
    });
  }

  openAddModal() {
    this.editingQuizId.set(null);
    this.quizForm.reset({
      question: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      correctAnswer: '',
      marks: 10,
      lessonId: this.lessons().length > 0 ? this.lessons()[0].lessonId : ''
    });
    this.isModalOpen.set(true);
  }

  openEditModal(quiz: any) {
    this.editingQuizId.set(quiz.quizId);
    this.quizForm.patchValue({
      question: quiz.question,
      optionA: quiz.optionA,
      optionB: quiz.optionB,
      optionC: quiz.optionC,
      optionD: quiz.optionD,
      correctAnswer: quiz.correctAnswer,
      marks: quiz.marks,
      lessonId: quiz.lesson ? quiz.lesson.lessonId : ''
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.quizForm.invalid) return;

    const formVal = this.quizForm.value;
    const selectedLesson = this.lessons().find(l => l.lessonId === +formVal.lessonId);

    const quizData = {
      question: formVal.question,
      optionA: formVal.optionA,
      optionB: formVal.optionB,
      optionC: formVal.optionC,
      optionD: formVal.optionD,
      correctAnswer: formVal.correctAnswer,
      marks: formVal.marks,
      lesson: selectedLesson
    };

    const id = this.editingQuizId();

    if (id !== null) {
      this.adminService.updateQuiz(id, quizData).subscribe({
        next: () => {
          this.loadQuizzes();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.adminService.createQuiz(quizData).subscribe({
        next: () => {
          this.loadQuizzes();
          this.closeModal();
        },
        error: (err) => console.error(err)
      });
    }
  }

  deleteQuiz(id: number) {
    if (confirm('Are you sure you want to delete this quiz question?')) {
      this.adminService.deleteQuiz(id).subscribe({
        next: () => this.loadQuizzes(),
        error: (err) => console.error(err)
      });
    }
  }
}
