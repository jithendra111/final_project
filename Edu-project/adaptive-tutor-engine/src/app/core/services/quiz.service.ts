import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  selectedAnswerIndex: number | null;
}

export interface Quiz {
  id: string;
  title: string;
  courseId: string;
  totalQuestions: number;
  timeLimitMinutes: number;
  questions: Question[];
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  timeTaken: string;
  questions: Question[];
}

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  private http = inject(HttpClient);
  private activeQuizSignal = signal<Quiz | null>(null);
  private quizResultSignal = signal<QuizResult | null>(null);

  activeQuiz = computed(() => this.activeQuizSignal());
  latestResult = computed(() => this.quizResultSignal());

  private quizzesSignal = signal<Record<string, Quiz>>({});

  constructor() {
    this.loadQuizzes();
  }

  loadQuizzes() {
    this.http.get<any[]>(`${environment.apiUrl}/quizzes`).subscribe({
      next: (data) => {
        const grouped: Record<string, Quiz> = {};
        data.forEach(q => {
          const courseId = q.lesson?.course?.courseCode || 'general';
          const key = `${courseId}_norm`;
          if (!grouped[key]) {
            grouped[key] = {
              id: key,
              title: `${q.lesson?.course?.courseName || 'Course'} Normalization Quiz`,
              courseId,
              totalQuestions: 0,
              timeLimitMinutes: 10,
              questions: []
            };
          }

          const mappedQuestion: Question = {
            id: q.quizId,
            text: q.question,
            options: [q.optionA, q.optionB, q.optionC, q.optionD],
            correctAnswerIndex: ['A', 'B', 'C', 'D'].indexOf(q.correctAnswer),
            selectedAnswerIndex: null
          };

          if (!grouped[key].questions.some(quest => quest.id === mappedQuestion.id)) {
            grouped[key].questions.push(mappedQuestion);
            grouped[key].totalQuestions = grouped[key].questions.length;
          }
        });
        this.quizzesSignal.set(grouped);
      },
      error: (err) => console.error('Failed to load quizzes from backend', err)
    });
  }

  getQuiz(id: string): Quiz | undefined {
    const quiz = this.quizzesSignal()[id];
    if (quiz) {
      return JSON.parse(JSON.stringify(quiz));
    }
    return undefined;
  }

  startQuiz(id: string): Quiz | null {
    const quiz = this.getQuiz(id);
    if (quiz) {
      this.activeQuizSignal.set(quiz);
      return quiz;
    }
    return null;
  }

  selectAnswer(questionId: number, answerIndex: number) {
    const quiz = this.activeQuizSignal();
    if (quiz) {
      const updatedQuestions = quiz.questions.map(q => {
        if (q.id === questionId) {
          return { ...q, selectedAnswerIndex: answerIndex };
        }
        return q;
      });
      this.activeQuizSignal.set({ ...quiz, questions: updatedQuestions });
    }
  }

  submitQuiz(timeTakenStr: string = '08:32'): QuizResult | null {
    const quiz = this.activeQuizSignal();
    if (!quiz) return null;

    let correctAnswers = 0;
    let wrongAnswers = 0;

    quiz.questions.forEach(q => {
      if (q.selectedAnswerIndex === q.correctAnswerIndex) {
        correctAnswers++;
      } else {
        wrongAnswers++;
      }
    });

    const score = Math.round((correctAnswers / quiz.totalQuestions) * 100);

    const result: QuizResult = {
      score,
      totalQuestions: quiz.totalQuestions,
      correctAnswers,
      wrongAnswers,
      timeTaken: timeTakenStr,
      questions: quiz.questions
    };

    this.quizResultSignal.set(result);
    this.activeQuizSignal.set(null); 
    return result;
  }
}
