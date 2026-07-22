import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  phone?: string;
  batch?: string;
  joinDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSignal = signal<User | null>(null);
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  currentUser = computed(() => this.currentUserSignal());
  isLoggedIn = computed(() => this.currentUserSignal() !== null);

  constructor() {
    this.loadSession();
  }

  private loadSession() {
    const savedUser = localStorage.getItem('adaptive_tutor_user');
    if (savedUser) {
      try {
        this.currentUserSignal.set(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('adaptive_tutor_user');
      }
    }
  }

  login(email: string, password: string, role?: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password, role }).pipe(
      tap((response) => {
        if (response.success) {
          const formattedRole = response.role ? (response.role.charAt(0).toUpperCase() + response.role.slice(1).toLowerCase()) : 'Student';
          const user: User = {
            id: response.studentId ? response.studentId.toString() : '999',
            name: response.fullName,
            email: response.email,
            avatar: 'assets/images/avatar.svg',
            role: formattedRole,
            phone: response.phone || '',
            batch: response.batchOrDepartment || '',
            joinDate: 'July 2026'
          };
          localStorage.setItem('adaptive_tutor_user', JSON.stringify(user));
          if (response.token) {
            localStorage.setItem('adaptive_tutor_token', response.token);
          }
          this.currentUserSignal.set(user);
        }
      })
    );
  }

  signup(student: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/students`, student);
  }

  signupTeacher(teacher: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/teachers`, teacher);
  }

  checkSetup(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/check-setup`);
  }

  setupFirstAdmin(admin: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/setup`, admin);
  }

  createAdditionalAdmin(admin: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/create`, admin);
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(email: string, otp: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/reset-password`, { email, otp, newPassword });
  }

  logout() {
    localStorage.removeItem('adaptive_tutor_user');
    localStorage.removeItem('adaptive_tutor_token');
    this.currentUserSignal.set(null);
  }

  updateProfile(updatedUser: Partial<User>) {
    const current = this.currentUserSignal();
    if (current) {
      const newUser = { ...current, ...updatedUser };
      localStorage.setItem('adaptive_tutor_user', JSON.stringify(newUser));
      this.currentUserSignal.set(newUser);
    }
  }
}
