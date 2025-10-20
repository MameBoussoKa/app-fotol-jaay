import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable, map, take } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): Observable<boolean> | boolean {
    return this.authService.currentUser$.pipe(
      take(1),
      map((user) => {
        if (user && (user.role === 'ADMIN' || user.role === 'MODERATOR')) {
          return true;
        }

        // If not authorized, redirect to home or unauthorized page
        this.router.navigate(['/']);
        return false;
      })
    );
  }
}
