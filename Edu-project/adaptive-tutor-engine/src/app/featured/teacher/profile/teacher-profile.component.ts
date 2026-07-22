import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService, User } from '../../../core/services/auth.service';

@Component({
  selector: 'app-teacher-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './teacher-profile.component.html',
  styleUrl: './teacher-profile.component.css'
})
export class TeacherProfileComponent {
  authService = inject(AuthService);

  isEditing = signal<boolean>(false);

  // Form Fields
  editName = signal<string>('');
  editPhone = signal<string>('');
  editBatch = signal<string>('');

  // Password fields
  currentPassword = signal<string>('');
  newPassword = signal<string>('');
  confirmPassword = signal<string>('');

  successMessage = signal<string>('');
  errorMessage = signal<string>('');

  startEdit() {
    const current = this.authService.currentUser();
    if (current) {
      this.editName.set(current.name);
      this.editPhone.set(current.phone || '');
      this.editBatch.set(current.batch || '');
      this.isEditing.set(true);
    }
  }

  cancelEdit() {
    this.isEditing.set(false);
  }

  saveProfile() {
    this.authService.updateProfile({
      name: this.editName(),
      phone: this.editPhone(),
      batch: this.editBatch()
    });
    this.isEditing.set(false);
    this.successMessage.set('Profile details updated successfully.');
    setTimeout(() => this.successMessage.set(''), 3000);
  }

  changePassword() {
    const cp = this.currentPassword().trim();
    const np = this.newPassword().trim();
    const cnp = this.confirmPassword().trim();

    if (!cp || !np || !cnp) {
      this.errorMessage.set('All password fields are required.');
      return;
    }

    if (np.length < 6) {
      this.errorMessage.set('New password must be at least 6 characters long.');
      return;
    }

    if (np !== cnp) {
      this.errorMessage.set('New passwords do not match.');
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('Password updated successfully.');

    // Clear inputs
    this.currentPassword.set('');
    this.newPassword.set('');
    this.confirmPassword.set('');

    setTimeout(() => this.successMessage.set(''), 3000);
  }
}
