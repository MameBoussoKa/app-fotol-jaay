import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../models/product.model';
import { ProductCard } from '../../../shared/components/product-card/product-card';
import { Paginator } from '../../../shared/components/paginator/paginator';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule, ProductCard, Paginator],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products: Product[] = [];
  totalProducts = 0;
  isLoading = true;

  searchTerm: string = '';
  isVip: boolean | null = null;
  publishDate: string = '';

  currentPage = 1;
  itemsPerPage = 6;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    this.productService.getProducts({
      status: 'APPROVED',
      page: this.currentPage,
      limit: this.itemsPerPage,
      search: this.searchTerm || undefined,
      isVip: this.isVip !== null ? this.isVip : undefined,
    }).subscribe({
      next: (result) => {
        // Mapper les données de l'API vers le modèle attendu par le template
        this.products = result.products.map(product => ({
          id: product.id,
          title: product.title,
          description: product.description,
          photos: product.photos.map((photo, index) => ({
            id: photo.id,
            url: `http://localhost:3003${photo.url}`, // Préfixer l'URL avec l'URL du backend
            filename: photo.filename,
            mimeType: photo.mimeType,
            size: photo.size,
            order: photo.order,
            productId: product.id
          })),
          price: product.price,
          category: (product.category?.name || 'Non catégorisé') as any,
          condition: product.condition as any,
          location: product.location as any,
          publishedAt: product.publishedAt,
          sellerPhone: product.user?.phone || '+225 01 02 03 04 05', // À adapter quand l'info sera disponible
          sellerWhatsapp: product.user?.phone || '+225 01 02 03 04 05', // À adapter quand l'info sera disponible
          isVip: product.isVip || false,
          status: product.status.toLowerCase() as any
        }));
        this.totalProducts = result.total;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des produits:', error);
        this.isLoading = false;
      }
    });
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.loadProducts();
  }

  onSearch() {
    this.currentPage = 1;
    this.loadProducts();
  }

  onFilterChange() {
    this.currentPage = 1;
    this.loadProducts();
  }
}
