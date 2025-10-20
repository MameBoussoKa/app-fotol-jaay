import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { faBrandSellcast } from '@ng-icons/font-awesome/brands';
import { RegisterForm } from '../../../shared/components/register-form/register-form';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-page',
  imports: [RouterLink, NgIcon, RegisterForm, CommonModule],
  viewProviders: [provideIcons({ faBrandSellcast })],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {
  isLoading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onRegister(credentials: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: string;
  }) {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService
      .register({
        firstName: credentials.firstName,
        lastName: credentials.lastName,
        email: credentials.email,
        password: credentials.password,
        role: credentials.role as any,
      })
      .subscribe({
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
