import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const user = authService.currentUser();

  if (authService.isLoggedIn() && user && user.role === 'Admin') {
    return true;
  }

  // Redirect to login if not admin
  router.navigate(['/login']);
  return false;
};
