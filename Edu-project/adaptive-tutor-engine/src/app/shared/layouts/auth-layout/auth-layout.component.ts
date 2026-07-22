import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css'
})
export class AuthLayoutComponent implements OnInit {
  private router = inject(Router);
  currentTheme = signal<'student' | 'teacher' | 'admin'>('student');

  ngOnInit() {
    this.detectTheme(this.router.url);
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.detectTheme(event.url);
    });
  }

  private detectTheme(url: string) {
    if (url.includes('teacher')) {
      this.currentTheme.set('teacher');
    } else if (url.includes('admin') || url.includes('setup')) {
      this.currentTheme.set('admin');
    } else {
      this.currentTheme.set('student');
    }
  }
}
