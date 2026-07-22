import { Component, signal, computed, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../../core/services/auth.service';
import { LogoComponent } from '../../components/logo.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LogoComponent],
  templateUrl: './admin-layout.component.html',
  styleUrl: '../main-layout/main-layout.component.css'
})
export class AdminLayoutComponent {
  authService = inject(AuthService);
  router = inject(Router);

  isSidebarCollapsed = signal<boolean>(false);
  isMobileDrawerOpen = signal<boolean>(false);
  isNotificationDropdownOpen = signal<boolean>(false);
  isProfileDropdownOpen = signal<boolean>(false);

  pageTitle = signal<string>('Admin Dashboard');

  notifications = signal([
    { id: 1, text: 'System Report: 5 new students registered today.', unread: true, time: '10 mins ago' },
    { id: 2, text: 'Backup operation completed successfully.', unread: false, time: '2 hours ago' }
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
    if (url.includes('/admin/dashboard')) this.pageTitle.set('Admin Dashboard');
    else if (url.includes('/admin/students')) this.pageTitle.set('Student Management');
    else if (url.includes('/admin/teachers')) this.pageTitle.set('Teacher Management');
    else if (url.includes('/admin/courses')) this.pageTitle.set('Course Management');
    else if (url.includes('/admin/lessons')) this.pageTitle.set('Lesson Management');
    else if (url.includes('/admin/assignments')) this.pageTitle.set('Assignment Management');
    else if (url.includes('/admin/quizzes')) this.pageTitle.set('Quiz Management');
    else if (url.includes('/admin/profile')) this.pageTitle.set('Admin Profile');
    else if (url.includes('/admin/settings')) this.pageTitle.set('Settings');
    else this.pageTitle.set('Admin Panel');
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
    this.router.navigate(['/login']);
  }
}
