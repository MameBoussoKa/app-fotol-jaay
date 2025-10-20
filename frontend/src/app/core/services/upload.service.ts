import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface UploadResponse {
  url: string;
  filename: string;
}

@Injectable({
  providedIn: 'root',
})
export class UploadService {
  private readonly API_URL = 'http://localhost:3003/api/upload';

  constructor(private http: HttpClient) {}

  uploadImage(file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('image', file);

    return this.http
      .post<UploadResponse>(`${this.API_URL}/image`, formData)
      .pipe(catchError(this.handleError));
  }

  uploadMultipleImages(files: File[]): Observable<UploadResponse[]> {
    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append(`images`, file);
    });

    return this.http
      .post<UploadResponse[]>(`${this.API_URL}/images`, formData)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unknown error occurred';

    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage =
        error.error?.message || `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error('UploadService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
