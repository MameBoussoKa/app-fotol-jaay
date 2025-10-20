import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService, Category } from '../../../core/services/category.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductCondition, SenegalCity } from '../../../models/product.model';

interface CapturedPhoto {
  id: number;
  url: string;
  file: File;
}

@Component({
  selector: 'app-product-create',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-create.html',
  styleUrl: './product-create.css',
})
export class ProductCreate {
  @ViewChild('cameraVideo', { static: false }) cameraVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('photoCanvas', { static: false }) photoCanvas!: ElementRef<HTMLCanvasElement>;

  productForm: FormGroup;
  categories: Category[] = [];
  capturedPhotos: CapturedPhoto[] = [];
  showCamera = false;
  isCapturing = false;
  isSubmitting = false;
  private stream: MediaStream | null = null;
  private nextPhotoId = 1;

  // Enums pour les templates
  productConditions: { value: ProductCondition; label: string }[] = [
    { value: 'NEW', label: 'Neuf' },
    { value: 'USED', label: 'Occasion' },
    { value: 'REFURBISHED', label: 'Reconditionné' },
    { value: 'DAMAGED', label: 'Endommagé' },
  ];

  senegalCities: { value: SenegalCity; label: string }[] = [
    { value: 'DAKAR', label: 'Dakar' },
    { value: 'THIES', label: 'Thiès' },
    { value: 'SAINT_LOUIS', label: 'Saint-Louis' },
    { value: 'ZIGUINCHOR', label: 'Ziguinchor' },
    { value: 'KAOLACK', label: 'Kaolack' },
    { value: 'LOUGA', label: 'Louga' },
    { value: 'TAMBACOUNDA', label: 'Tambacounda' },
    { value: 'KEDOUGOU', label: 'Kédougou' },
    { value: 'KOLDA', label: 'Kolda' },
    { value: 'FATICK', label: 'Fatick' },
    { value: 'DIOURBEL', label: 'Diourbel' },
    { value: 'MATAM', label: 'Matam' },
    { value: 'KAFFRINE', label: 'Kaffrine' },
    { value: 'SEDHIOU', label: 'Sédhiou' },
  ];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      description: [
        '',
        [Validators.required, Validators.minLength(20), Validators.maxLength(2000)],
      ],
      price: [null, [Validators.required, Validators.min(0)]],
      categoryId: ['', Validators.required],
      condition: ['NEW', Validators.required],
      location: ['', Validators.required],
      phone: ['', Validators.required],
      whatsapp: [''],
    });

    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories:', error);
      },
    });
  }

  onSubmit() {
    if (this.productForm.valid && this.capturedPhotos.length > 0) {
      this.isSubmitting = true;

      const formValue = this.productForm.value;
      const productData = {
        title: formValue.title,
        description: formValue.description,
        price: formValue.price,
        categoryId: formValue.categoryId,
        condition: formValue.condition,
        location: formValue.location,
        images: this.capturedPhotos.map((photo) => photo.url), // À adapter selon l'API
      };

      this.productService.createProduct(productData).subscribe({
        next: (product) => {
          console.log('Produit créé:', product);
          this.router.navigate(['/seller/products']);
        },
        error: (error) => {
          console.error('Erreur lors de la création du produit:', error);
          this.isSubmitting = false;
        },
      });
    } else {
      this.productForm.markAllAsTouched();
    }
  }

  async openCamera() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // Caméra arrière par défaut
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });

      this.showCamera = true;

      // Attendre que le template soit rendu
      setTimeout(() => {
        if (this.cameraVideo) {
          this.cameraVideo.nativeElement.srcObject = this.stream;
        }
      }, 100);
    } catch (error) {
      console.error("Erreur lors de l'accès à la caméra:", error);
      alert("Impossible d'accéder à la caméra. Vérifiez les permissions.");
    }
  }

  capturePhoto() {
    if (!this.cameraVideo || !this.photoCanvas) return;

    this.isCapturing = true;

    const video = this.cameraVideo.nativeElement;
    const canvas = this.photoCanvas.nativeElement;
    const context = canvas.getContext('2d');

    if (!context) return;

    // Ajuster la taille du canvas
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Dessiner l'image de la vidéo sur le canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convertir en blob
    canvas.toBlob(
      (blob) => {
        if (blob) {
          const file = new File([blob], `photo_${this.nextPhotoId}.jpg`, { type: 'image/jpeg' });
          const url = URL.createObjectURL(blob);

          this.capturedPhotos.push({
            id: this.nextPhotoId,
            url: url,
            file: file,
          });

          this.nextPhotoId++;

          // Fermer immédiatement la modal après la capture
          this.closeCamera();
        } else {
          console.log('Erreur: blob est null');
        }
        this.isCapturing = false;
      },
      'image/jpeg',
      0.8
    );
  }

  closeCamera() {
    this.showCamera = false;

    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
  }

  removePhoto(photoId: number) {
    const index = this.capturedPhotos.findIndex((photo) => photo.id === photoId);
    if (index !== -1) {
      // Libérer l'URL de l'objet
      URL.revokeObjectURL(this.capturedPhotos[index].url);
      this.capturedPhotos.splice(index, 1);
    }
  }

  ngOnDestroy() {
    // Nettoyer les streams et URLs lors de la destruction du composant
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
    }

    this.capturedPhotos.forEach((photo) => {
      URL.revokeObjectURL(photo.url);
    });
  }
}
