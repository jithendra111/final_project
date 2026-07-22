import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const teacherGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const user = authService.currentUser();

  if (authService.isLoggedIn() && user && user.role === 'Teacher') {
    return true;
  }

  // Redirect to teacher login
  router.navigate(['/teacher/login']);
  return false;
};
