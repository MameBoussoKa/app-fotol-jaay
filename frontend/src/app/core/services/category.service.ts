import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
}

export interface UpdateCategoryRequest {
  name?: string;
  description?: string;
}

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly API_URL = 'http://localhost:3003/api/categories';

  constructor(private http: HttpClient) {}

  getCategories(): Observable<Category[]> {
    return this.http.get<{ success: boolean; data: { items: Category[] } }>(this.API_URL).pipe(
      map((response) => response.data.items),
      catchError(this.handleError)
    );
  }

  getCategory(id: string): Observable<Category> {
    return this.http.get<{ success: boolean; data: Category }>(`${this.API_URL}/${id}`).pipe(
      map((response) => response.data),
      catchError(this.handleError)
    );
  }

  createCategory(category: CreateCategoryRequest): Observable<Category> {
    return this.http.post<{ success: boolean; data: Category }>(this.API_URL, category).pipe(
      map((response) => response.data),
      catchError(this.handleError)
    );
  }

  updateCategory(id: string, category: UpdateCategoryRequest): Observable<Category> {
    return this.http
      .put<{ success: boolean; data: Category }>(`${this.API_URL}/${id}`, category)
      .pipe(
        map((response) => response.data),
        catchError(this.handleError)
      );
  }

  deleteCategory(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(catchError(this.handleError));
  }

  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unknown error occurred';

    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage =
        error.error?.message || `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error('CategoryService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
