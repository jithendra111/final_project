import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { teacherGuard } from './core/guards/teacher.guard';
import { adminGuard } from './core/guards/admin.guard';
import { AuthLayoutComponent } from './shared/layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './shared/layouts/main-layout/main-layout.component';
import { TeacherLayoutComponent } from './shared/layouts/teacher-layout/teacher-layout.component';
import { AdminLayoutComponent } from './shared/layouts/admin-layout/admin-layout.component';

// Student components
import { LoginComponent } from './featured/auth/login/login.component';
import { SignupComponent } from './featured/auth/signup/signup.component';
import { ForgotPasswordComponent } from './featured/auth/forgot-password/forgot-password.component';
import { DashboardComponent } from './featured/dashboard/dashboard.component';
import { CoursesComponent } from './featured/courses/courses.component';
import { CourseDetailsComponent } from './featured/course-details/course-details.component';
import { LessonComponent } from './featured/lesson/lesson.component';
import { QuizComponent } from './featured/quiz/quiz.component';
import { QuizResultComponent } from './featured/quiz-result/quiz-result.component';
import { AITutorComponent } from './featured/ai-tutor/ai-tutor.component';
import { StudyMaterialComponent } from './featured/study-material/study-material.component';
import { ProfileComponent } from './featured/profile/profile.component';
import { SettingsComponent } from './featured/settings/settings.component';
import { NotFoundComponent } from './featured/not-found/not-found.component';

// Teacher components
import { TeacherLoginComponent } from './featured/teacher/login/teacher-login.component';
import { TeacherSignupComponent } from './featured/teacher/signup/teacher-signup.component';
import { TeacherDashboardComponent } from './featured/teacher/dashboard/teacher-dashboard.component';
import { TeacherCoursesComponent } from './featured/teacher/courses/teacher-courses.component';
import { TeacherLessonsComponent } from './featured/teacher/lessons/teacher-lessons.component';
import { TeacherStudentsComponent } from './featured/teacher/students/teacher-students.component';
import { TeacherAssignmentsComponent } from './featured/teacher/assignments/teacher-assignments.component';
import { TeacherQuizzesComponent } from './featured/teacher/quizzes/teacher-quizzes.component';
import { TeacherNotificationsComponent } from './featured/teacher/notifications/teacher-notifications.component';
import { TeacherProfileComponent } from './featured/teacher/profile/teacher-profile.component';
import { TeacherSettingsComponent } from './featured/teacher/settings/teacher-settings.component';

// Admin components
import { AdminDashboardComponent } from './featured/admin/dashboard/admin-dashboard.component';
import { AdminSetupComponent } from './featured/admin/setup/admin-setup.component';
import { AdminLoginComponent } from './featured/admin/login/admin-login.component';
import { AdminStudentsComponent } from './featured/admin/students/admin-students.component';
import { AdminTeachersComponent } from './featured/admin/teachers/admin-teachers.component';
import { AdminCoursesComponent } from './featured/admin/courses/admin-courses.component';
import { AdminLessonsComponent } from './featured/admin/lessons/admin-lessons.component';
import { AdminAssignmentsComponent } from './featured/admin/assignments/admin-assignments.component';
import { AdminQuizzesComponent } from './featured/admin/quizzes/admin-quizzes.component';

export const routes: Routes = [
  // Guest Routes (Auth Layout)
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      { path: 'signup', component: SignupComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: 'teacher/login', component: TeacherLoginComponent },
      { path: 'teacher/signup', component: TeacherSignupComponent },
      { path: 'admin/login', component: AdminLoginComponent },
      { path: 'admin/setup', component: AdminSetupComponent }
    ]
  },

  // Protected Student Routes (Main Layout)
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'courses', component: CoursesComponent },
      { path: 'courses/:id', component: CourseDetailsComponent },
      { path: 'lesson/:id', component: LessonComponent },
      { path: 'quiz/:id', component: QuizComponent },
      { path: 'quiz-result', component: QuizResultComponent },
      { path: 'ai-tutor', component: AITutorComponent },
      { path: 'study-material', component: StudyMaterialComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'settings', component: SettingsComponent },
      { path: '404', component: NotFoundComponent }
    ]
  },

  // Protected Teacher Routes (Teacher Layout)
  {
    path: 'teacher',
    component: TeacherLayoutComponent,
    canActivate: [teacherGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: TeacherDashboardComponent },
      { path: 'courses', component: TeacherCoursesComponent },
      { path: 'lessons', component: TeacherLessonsComponent },
      { path: 'students', component: TeacherStudentsComponent },
      { path: 'assignments', component: TeacherAssignmentsComponent },
      { path: 'quizzes', component: TeacherQuizzesComponent },
      { path: 'notifications', component: TeacherNotificationsComponent },
      { path: 'profile', component: TeacherProfileComponent },
      { path: 'settings', component: TeacherSettingsComponent }
    ]
  },

  // Protected Admin Routes (Admin Layout)
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'students', component: AdminStudentsComponent },
      { path: 'teachers', component: AdminTeachersComponent },
      { path: 'courses', component: AdminCoursesComponent },
      { path: 'lessons', component: AdminLessonsComponent },
      { path: 'assignments', component: AdminAssignmentsComponent },
      { path: 'quizzes', component: AdminQuizzesComponent }
    ]
  },

  // Wildcard Fallback redirects to 404 page
  { path: '**', redirectTo: '404' }
];
