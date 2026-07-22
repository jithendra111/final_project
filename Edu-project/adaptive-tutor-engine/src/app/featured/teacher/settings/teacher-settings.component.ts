import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-teacher-settings',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './teacher-settings.component.html',
  styleUrl: './teacher-settings.component.css'
})
export class TeacherSettingsComponent {
  authService = inject(AuthService);
  router = inject(Router);

  theme = signal<string>('light');
  emailNotif = signal<boolean>(true);
  gradingNotif = signal<boolean>(true);
  annNotif = signal<boolean>(true);
  language = signal<string>('en');

  successMessage = signal<string>('');

  setTheme(selectedTheme: string) {
    this.theme.set(selectedTheme);
  }

  saveSettings() {
    this.successMessage.set('Settings updated successfully.');
    setTimeout(() => this.successMessage.set(''), 3000);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/teacher/login']);
  }
}
