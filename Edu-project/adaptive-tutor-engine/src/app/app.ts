import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('adaptive-tutor-engine');

  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit() {
    this.authService.checkSetup().subscribe({
      next: (response) => {
        if (!response.setupCompleted) {
          this.router.navigate(['/admin/setup']);
        }
      },
      error: (err) => console.error('Error checking admin setup:', err)
    });
  }
}
