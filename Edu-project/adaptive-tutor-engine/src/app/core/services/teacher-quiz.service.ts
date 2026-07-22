import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Question } from './quiz.service';

export interface TeacherQuiz {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  timeLimitMinutes: number;
  questionsCount: number;
  isPublished: boolean;
  questions: Question[];
}

@Injectable({
  providedIn: 'root'
})
export class TeacherQuizService {
  private http = inject(HttpClient);
  private quizzesSignal = signal<TeacherQuiz[]>([]);

  quizzes = computed(() => this.quizzesSignal());

  constructor() {
    this.loadQuizzes();
  }

  loadQuizzes() {
    this.http.get<any[]>(`${environment.apiUrl}/quizzes`).subscribe({
      next: (data) => {
        const quizMap = new Map<string, TeacherQuiz>();
        data.forEach(q => {
          const courseId = q.lesson?.course?.courseCode || 'general';
          const courseTitle = q.lesson?.course?.courseName || 'General';
          const key = `${courseId}_quiz`;
          
          if (!quizMap.has(key)) {
            quizMap.set(key, {
              id: key,
              title: `${courseTitle} Chapter Quiz`,
              courseId,
              courseTitle,
              timeLimitMinutes: 10,
              questionsCount: 0,
              isPublished: true,
              questions: []
            });
          }

          const teacherQuiz = quizMap.get(key)!;
          const mappedQuestion: Question = {
            id: q.quizId,
            text: q.question,
            options: [q.optionA, q.optionB, q.optionC, q.optionD],
            correctAnswerIndex: ['A', 'B', 'C', 'D'].indexOf(q.correctAnswer),
            selectedAnswerIndex: null
          };
          
          // Prevent duplicates
          if (!teacherQuiz.questions.some(quest => quest.id === mappedQuestion.id)) {
            teacherQuiz.questions.push(mappedQuestion);
            teacherQuiz.questionsCount = teacherQuiz.questions.length;
          }
        });

        this.quizzesSignal.set(Array.from(quizMap.values()));
      },
      error: (err) => console.error('Failed to load quizzes', err)
    });
  }

  getQuizById(id: string): TeacherQuiz | undefined {
    return this.quizzesSignal().find(q => q.id === id);
  }

  addQuiz(newQuiz: Omit<TeacherQuiz, 'id' | 'questionsCount' | 'isPublished' | 'questions'>) {
    // Add placeholder question to seed the quiz on backend
    this.http.get<any[]>(`${environment.apiUrl}/courses`).subscribe({
      next: (courses) => {
        const course = courses.find(c => c.courseCode === newQuiz.courseId);
        if (course && course.lessons && course.lessons.length > 0) {
          const dbLessonId = course.lessons[0].dbId;
          const payload = {
            question: `Placeholder Quiz Question for ${newQuiz.title}`,
            optionA: 'Option 1',
            optionB: 'Option 2',
            optionC: 'Option 3',
            optionD: 'Option 4',
            correctAnswer: 'A',
            marks: 10,
            lesson: { lessonId: dbLessonId }
          };

          this.http.post<any>(`${environment.apiUrl}/quizzes`, payload).subscribe({
            next: () => this.loadQuizzes(),
            error: (err) => console.error('Failed to add quiz placeholder question', err)
          });
        }
      }
    });
  }

  updateQuiz(id: string, updated: Partial<TeacherQuiz>) {
    // Local update only since quiz details are aggregated
    this.quizzesSignal.update(list =>
      list.map(q => (q.id === id ? { ...q, ...updated } : q))
    );
  }

  deleteQuiz(id: string) {
    const quiz = this.getQuizById(id);
    if (!quiz) return;
    quiz.questions.forEach(q => {
      this.deleteQuestion(id, q.id);
    });
  }

  togglePublish(id: string) {
    this.quizzesSignal.update(list =>
      list.map(q => (q.id === id ? { ...q, isPublished: !q.isPublished } : q))
    );
  }

  addQuestion(quizId: string, question: Omit<Question, 'id' | 'selectedAnswerIndex'>) {
    const courseId = quizId.replace('_quiz', '');
    
    this.http.get<any[]>(`${environment.apiUrl}/courses`).subscribe({
      next: (courses) => {
        const course = courses.find(c => c.id === courseId);
        if (course && course.lessons && course.lessons.length > 0) {
          const dbLessonId = (course.lessons[0] as any).dbId;
          const options = question.options;
          const payload = {
            question: question.text,
            optionA: options[0] || '',
            optionB: options[1] || '',
            optionC: options[2] || '',
            optionD: options[3] || '',
            correctAnswer: ['A', 'B', 'C', 'D'][question.correctAnswerIndex] || 'A',
            marks: 10,
            lesson: { lessonId: dbLessonId }
          };

          this.http.post<any>(`${environment.apiUrl}/quizzes`, payload).subscribe({
            next: () => this.loadQuizzes(),
            error: (err) => console.error('Failed to add quiz question', err)
          });
        }
      }
    });
  }

  deleteQuestion(quizId: string, questionId: number) {
    this.http.delete(`${environment.apiUrl}/quizzes/${questionId}`, { responseType: 'text' }).subscribe({
      next: () => this.loadQuizzes(),
      error: (err) => console.error('Failed to delete question', err)
    });
  }
}
