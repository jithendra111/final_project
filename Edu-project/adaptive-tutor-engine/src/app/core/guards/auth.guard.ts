import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {

  console.log('===== AUTH GUARD =====');
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('Logged In:', authService.isLoggedIn());

  if (authService.isLoggedIn()) {
    return true;
  }

  console.log('Redirecting to Login');
  router.navigate(['/login']);
  return false;
};