import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  categoryId: string;
  sellerId: string;
  photos: {
    id: string;
    url: string;
    filename: string;
    mimeType: string;
    size: number;
    order: number;
    productId: string;
    createdAt: string;
  }[];
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  condition: string;
  location: string;
  isVip: boolean;
  viewCount: number;
  category?: {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    phone: string | null;
    email: string;
  };
}

export interface ProductFilters {
  status?: string;
  page?: number;
  limit?: number;
  search?: string;
  isVip?: boolean;
}

export interface CreateProductRequest {
  title: string;
  description: string;
  price: number;
  categoryId: string;
  condition: 'NEW' | 'USED' | 'REFURBISHED' | 'DAMAGED';
  location: 'DAKAR' | 'SAINT_LOUIS' | 'ZIGUINCHOR' | 'KAOLACK' | 'THIES' | 'LOUGA' | 'TAMBACOUNDA' | 'KEDOUGOU' | 'KOLDA' | 'FATICK' | 'DIOURBEL' | 'MATAM' | 'KAFFRINE' | 'SEDHIOU';
  images: string[];
}

export interface UpdateProductRequest {
  title?: string;
  description?: string;
  price?: number;
  categoryId?: string;
  condition?: 'NEW' | 'USED' | 'REFURBISHED' | 'DAMAGED';
  location?: 'DAKAR' | 'SAINT_LOUIS' | 'ZIGUINCHOR' | 'KAOLACK' | 'THIES' | 'LOUGA' | 'TAMBACOUNDA' | 'KEDOUGOU' | 'KOLDA' | 'FATICK' | 'DIOURBEL' | 'MATAM' | 'KAFFRINE' | 'SEDHIOU';
  images?: string[];
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly API_URL = 'http://localhost:3003/api/products';

  constructor(private http: HttpClient) {}

  getProducts(filters?: ProductFilters): Observable<{ products: Product[]; total: number }> {
    let params = new HttpParams();

    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params = params.set(key, value.toString());
        }
      });
    }

    return this.http
      .get<{ success: boolean; data: { items: Product[]; total: number } }>(this.API_URL, { params })
      .pipe(
        map(response => ({
          products: response.data.items,
          total: response.data.total
        })),
        catchError(this.handleError)
      );
  }

  getProduct(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.API_URL}/${id}`).pipe(catchError(this.handleError));
  }

  createProduct(product: CreateProductRequest): Observable<Product> {
    return this.http.post<Product>(this.API_URL, product).pipe(catchError(this.handleError));
  }

  updateProduct(id: string, product: UpdateProductRequest): Observable<Product> {
    return this.http
      .put<Product>(`${this.API_URL}/${id}`, product)
      .pipe(catchError(this.handleError));
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(catchError(this.handleError));
  }

  approveProduct(id: string): Observable<Product> {
    return this.http
      .patch<Product>(`${this.API_URL}/${id}/approve`, {})
      .pipe(catchError(this.handleError));
  }

  rejectProduct(id: string, reason: string): Observable<Product> {
    return this.http
      .patch<Product>(`${this.API_URL}/${id}/reject`, { reason })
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

    console.error('ProductService Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
