import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { faBrandSellcast } from '@ng-icons/font-awesome/brands';
import { LoginForm } from '../../../shared/components/login-form/login-form';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, NgIcon, LoginForm, CommonModule],
  viewProviders: [provideIcons({ faBrandSellcast })],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  isLoading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(credentials: { email: string; password: string }) {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(credentials).subscribe({
      next: () => {
        this.isLoading = false;
        // Redirect based on user role
        const user = this.authService.currentUser;
        if (user?.role === 'ADMIN' || user?.role === 'MODERATOR') {
          this.router.navigate(['/admin']);
        } else if (user?.role === 'VENDOR') {
          this.router.navigate(['/seller']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.message;
      },
    });
  }
}
