import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'USER' | 'VENDOR' | 'VIP' | 'MODERATOR' | 'ADMIN';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'USER' | 'VENDOR' | 'VIP' | 'MODERATOR' | 'ADMIN';
}

export interface AuthResponse {
  data: {
    accessToken: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = 'http://localhost:3003/api/auth';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.loadUserFromStorage();
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/login`, credentials, { withCredentials: true })
      .pipe(
        tap((response) => {
          this.setToken(response.data.accessToken);
          this.loadUserProfile();
        }),
        catchError(this.handleError)
      );
  }

  register(credentials: RegisterCredentials): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/register`, credentials, { withCredentials: true })
      .pipe(
        tap((response) => {
          this.setToken(response.data.accessToken);
          this.loadUserProfile();
        }),
        catchError(this.handleError)
      );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.API_URL}/logout`, {}, { withCredentials: true }).pipe(
      tap(() => {
        this.clearToken();
        this.currentUserSubject.next(null);
        this.router.navigate(['/auth/login']);
      }),
      catchError(this.handleError)
    );
  }

  refreshToken(): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/refresh-token`, {}, { withCredentials: true })
      .pipe(
        tap((response) => {
          this.setToken(response.data.accessToken);
        }),
        catchError(this.handleError)
      );
  }

  getProfile(): Observable<User> {
    return this.http.get<any>(`${this.API_URL}/profile`, { withCredentials: true }).pipe(
      map((response) => response.data),
      tap((user) => {
        this.currentUserSubject.next(user);
        localStorage.setItem('user', JSON.stringify(user));
      }),
      catchError(this.handleError)
    );
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  hasRole(role: string): boolean {
    return this.currentUser?.role === role;
  }

  hasAnyRole(roles: string[]): boolean {
    return roles.includes(this.currentUser?.role || '');
  }

  isAdmin(): boolean {
    return this.hasRole('ADMIN');
  }

  isVendor(): boolean {
    return this.hasRole('VENDOR');
  }

  isModerator(): boolean {
    return this.hasRole('MODERATOR');
  }

  private loadUserFromStorage(): void {
    const token = this.getToken();
    const user = localStorage.getItem('user');

    if (token && user) {
      try {
        this.currentUserSubject.next(JSON.parse(user));
      } catch (error) {
        this.clearToken();
      }
    }
  }

  private loadUserProfile(): void {
    if (this.getToken()) {
      this.getProfile().subscribe();
    }
  }

  private setToken(token: string): void {
    localStorage.setItem('accessToken', token);
  }

  private getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  private clearToken(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      errorMessage =
        error.error?.message || `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error('AuthService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
