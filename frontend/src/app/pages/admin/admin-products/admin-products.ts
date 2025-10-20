import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../../core/services/product.service';

@Component({
  selector: 'app-admin-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
})
export class AdminProducts implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  filteredProducts = signal<Product[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');

  // Filters
  statusFilter = signal<string>('all');
  searchTerm = signal<string>('');

  // Pagination
  currentPage = signal(1);
  pageSize = signal(10);
  totalProducts = signal(0);

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    const filters: any = {
      page: this.currentPage(),
      limit: this.pageSize(),
    };

    if (this.statusFilter() !== 'all') {
      filters.status = this.statusFilter();
    }

    if (this.searchTerm()) {
      filters.search = this.searchTerm();
    }

    this.productService.getProducts(filters).subscribe({
      next: (response) => {
        // Mapper les URLs des photos
        const mappedProducts = response.products.map(product => ({
          ...product,
          photos: product.photos.map(photo => ({
            ...photo,
            url: `http://localhost:3003${photo.url}`
          }))
        }));
        this.products.set(mappedProducts);
        this.filteredProducts.set(mappedProducts);
        this.totalProducts.set(response.total);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(error.message);
        this.isLoading.set(false);
      },
    });
  }

  onStatusFilterChange(status: string) {
    this.statusFilter.set(status);
    this.currentPage.set(1);
    this.loadProducts();
  }

  onSearchChange(search: string) {
    this.searchTerm.set(search);
    this.currentPage.set(1);
    this.loadProducts();
  }

  approveProduct(productId: string) {
    this.productService.approveProduct(productId).subscribe({
      next: (updatedProduct) => {
        this.updateProductInList(updatedProduct);
      },
      error: (error) => {
        this.errorMessage.set(error.message);
      },
    });
  }

  rejectProduct(productId: string) {
    const reason = prompt('Raison du rejet:');
    if (reason) {
      this.productService.rejectProduct(productId, reason).subscribe({
        next: (updatedProduct) => {
          this.updateProductInList(updatedProduct);
        },
        error: (error) => {
          this.errorMessage.set(error.message);
        },
      });
    }
  }

  private updateProductInList(updatedProduct: Product) {
    const currentProducts = this.products();
    const index = currentProducts.findIndex((p) => p.id === updatedProduct.id);
    if (index !== -1) {
      currentProducts[index] = updatedProduct;
      this.products.set([...currentProducts]);
      this.filteredProducts.set([...currentProducts]);
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'APPROVED':
        return 'badge badge-success';
      case 'REJECTED':
        return 'badge badge-error';
      case 'PENDING':
        return 'badge badge-warning';
      case 'EXPIRED':
        return 'badge badge-neutral';
      default:
        return 'badge';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'APPROVED':
        return 'Approuvé';
      case 'REJECTED':
        return 'Rejeté';
      case 'PENDING':
        return 'En attente';
      case 'EXPIRED':
        return 'Expiré';
      default:
        return status;
    }
  }
}
