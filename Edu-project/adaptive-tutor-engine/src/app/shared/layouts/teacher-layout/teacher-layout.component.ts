import { Component, signal, computed, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../../core/services/auth.service';
import { LogoComponent } from '../../components/logo.component';

@Component({
  selector: 'app-teacher-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LogoComponent],
  templateUrl: './teacher-layout.component.html',
  styleUrl: './teacher-layout.component.css'
})
export class TeacherLayoutComponent {
  authService = inject(AuthService);
  router = inject(Router);

  isSidebarCollapsed = signal<boolean>(false);
  isMobileDrawerOpen = signal<boolean>(false);
  isNotificationDropdownOpen = signal<boolean>(false);
  isProfileDropdownOpen = signal<boolean>(false);

  pageTitle = signal<string>('Teacher Dashboard');

  notifications = signal([
    { id: 1, text: 'New assignment submission from Amit Sharma', unread: true, time: '2 mins ago' },
    { id: 2, text: 'Quiz: Database Normalization has been published', unread: false, time: '1 hour ago' },
    { id: 3, text: 'Weekly student progress report ready', unread: false, time: '1 day ago' }
  ]);

  hasUnreadNotifications = computed(() => this.notifications().some(n => n.unread));

  constructor() {
    this.updateTitleByUrl(this.router.url);
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.updateTitleByUrl(event.urlAfterRedirects || event.url);
      this.closeOverlays();
    });
  }

  private updateTitleByUrl(url: string) {
    if (url.includes('/teacher/dashboard')) this.pageTitle.set('Teacher Dashboard');
    else if (url.includes('/teacher/courses')) this.pageTitle.set('Manage Courses');
    else if (url.includes('/teacher/lessons')) this.pageTitle.set('Manage Lessons');
    else if (url.includes('/teacher/students')) this.pageTitle.set('Student Management');
    else if (url.includes('/teacher/assignments')) this.pageTitle.set('Assignments');
    else if (url.includes('/teacher/quizzes')) this.pageTitle.set('Quiz Management');
    else if (url.includes('/teacher/notifications')) this.pageTitle.set('Notifications & Announcements');
    else if (url.includes('/teacher/profile')) this.pageTitle.set('Teacher Profile');
    else if (url.includes('/teacher/settings')) this.pageTitle.set('Settings');
    else this.pageTitle.set('Teacher Engine');
  }

  toggleSidebar() {
    this.isSidebarCollapsed.update(v => !v);
  }

  toggleMobileDrawer() {
    this.isMobileDrawerOpen.update(v => !v);
  }

  toggleNotifications(event: MouseEvent) {
    event.stopPropagation();
    this.isNotificationDropdownOpen.update(v => !v);
    this.isProfileDropdownOpen.set(false);
  }

  toggleProfileDropdown(event: MouseEvent) {
    event.stopPropagation();
    this.isProfileDropdownOpen.update(v => !v);
    this.isNotificationDropdownOpen.set(false);
  }

  closeOverlays() {
    this.isNotificationDropdownOpen.set(false);
    this.isProfileDropdownOpen.set(false);
    this.isMobileDrawerOpen.set(false);
  }

  markAllAsRead() {
    this.notifications.update(notifs =>
      notifs.map(n => ({ ...n, unread: false }))
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/teacher/login']);
  }
}
