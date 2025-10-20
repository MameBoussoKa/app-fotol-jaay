import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-my-products',
  imports: [],
  templateUrl: './my-products.html',
  styleUrl: './my-products.css',
})
export class MyProducts implements OnInit {
  @Output() switchToCreate = new EventEmitter<void>();

  products: Product[] = [];
  isLoading = true;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadMyProducts();
  }

  loadMyProducts() {
    this.isLoading = true;
    // Pour l'instant, on charge tous les produits. À adapter quand l'authentification sera implémentée
    this.productService.getProducts().subscribe({
      next: (result) => {
        // Mapper les données de l'API vers le modèle attendu par le template
        this.products = result.products.map((product) => ({
          id: product.id,
          title: product.title,
          description: product.description,
          photos: product.photos.map((photo, index) => ({
            id: photo.id,
            url: `http://localhost:3003${photo.url}`,
            filename: photo.filename,
            mimeType: photo.mimeType,
            size: photo.size,
            order: photo.order,
            productId: product.id,
          })),
          price: product.price,
          category: (product.category?.name || 'Non catégorisé') as any,
          condition: product.condition as any,
          location: product.location as any,
          publishedAt: product.createdAt,
          sellerPhone: product.user?.phone || '+225 01 02 03 04 05', // À adapter quand l'info sera disponible
          sellerWhatsapp: product.user?.phone || '+225 01 02 03 04 05', // À adapter quand l'info sera disponible
          isVip: product.isVip || false,
          views: product.viewCount || 0,
          likes: 0, // À adapter quand l'info sera disponible
          status: product.status.toLowerCase() as any,
        }));
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des produits:', error);
        this.isLoading = false;
      },
    });
  }

  get activeProducts(): number {
    return this.products.filter((p) => p.status === 'APPROVED').length;
  }

  goToCreate() {
    this.switchToCreate.emit();
  }
}
