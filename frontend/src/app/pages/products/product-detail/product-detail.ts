import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Product, Photo } from '../../../models/product.model';

@Component({
  selector: 'app-product-detail',
  imports: [DatePipe, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  product: Product | undefined;

  private products: Product[] = [
    {
      id: '1',
      title: 'Téléphone Samsung Galaxy S21',
      description: 'Téléphone haut de gamme avec écran AMOLED et appareil photo excellent.',
      photos: [
        {
          id: '1',
          url: '/img-iphone.png',
          filename: 's21_1.jpg',
          mimeType: 'image/jpeg',
          size: 1024000,
          order: 1,
          productId: '1',
        },
        {
          id: '2',
          url: '/img-iphone.png',
          filename: 's21_2.jpg',
          mimeType: 'image/jpeg',
          size: 950000,
          order: 2,
          productId: '1',
        },
      ],
      publishedAt: '2023-10-01T10:00:00Z',
      sellerPhone: '+225 01 02 03 04 05',
      sellerWhatsapp: '+225 01 02 03 04 05',
      isVip: true,
    },
    {
      id: '2',
      title: 'Ordinateur portable Dell XPS 13',
      description: 'Ultrabook léger et puissant, parfait pour le travail et les voyages.',
      photos: [
        {
          id: '3',
          url: '/img-iphone.png',
          filename: 'xps13_1.jpg',
          mimeType: 'image/jpeg',
          size: 1200000,
          order: 1,
          productId: '2',
        },
        {
          id: '4',
          url: '/img-iphone.png',
          filename: 'xps13_2.jpg',
          mimeType: 'image/jpeg',
          size: 1100000,
          order: 2,
          productId: '2',
        },
        {
          id: '5',
          url: '/img-iphone.png',
          filename: 'xps13_3.jpg',
          mimeType: 'image/jpeg',
          size: 1050000,
          order: 3,
          productId: '2',
        },
      ],
      publishedAt: '2023-10-02T14:30:00Z',
      sellerPhone: '+225 01 02 03 04 06',
      sellerWhatsapp: '+225 01 02 03 04 06',
      isVip: false,
    },
    {
      id: '3',
      title: 'Vélo électrique Trek',
      description: 'Vélo électrique confortable avec batterie longue durée.',
      photos: [
        {
          id: '6',
          url: '/img-iphone.png',
          filename: 'trek_1.jpg',
          mimeType: 'image/jpeg',
          size: 1300000,
          order: 1,
          productId: '3',
        },
      ],
      publishedAt: '2023-10-03T09:15:00Z',
      sellerPhone: '+225 01 02 03 04 07',
      sellerWhatsapp: '+225 01 02 03 04 07',
      isVip: true,
    },
    {
      id: '4',
      title: 'Montre connectée Apple Watch Series 7',
      description: 'Montre intelligente avec suivi de santé et notifications.',
      photos: [
        {
          id: '7',
          url: '/img-iphone.png',
          filename: 'watch7_1.jpg',
          mimeType: 'image/jpeg',
          size: 800000,
          order: 1,
          productId: '4',
        },
        {
          id: '8',
          url: '/img-iphone.png',
          filename: 'watch7_2.jpg',
          mimeType: 'image/jpeg',
          size: 750000,
          order: 2,
          productId: '4',
        },
      ],
      publishedAt: '2023-10-04T11:45:00Z',
      sellerPhone: '+225 01 02 03 04 08',
      sellerWhatsapp: '+225 01 02 03 04 08',
      isVip: false,
    },
    {
      id: '5',
      title: 'Casque audio Bose QuietComfort 35',
      description: 'Casque sans fil avec réduction de bruit active.',
      photos: [
        {
          id: '9',
          url: '/img-iphone.png',
          filename: 'bose_1.jpg',
          mimeType: 'image/jpeg',
          size: 900000,
          order: 1,
          productId: '5',
        },
      ],
      publishedAt: '2023-10-05T16:20:00Z',
      sellerPhone: '+225 01 02 03 04 09',
      sellerWhatsapp: '+225 01 02 03 04 09',
      isVip: true,
    },
    {
      id: '6',
      title: 'Tablette Samsung Galaxy Tab S7',
      description: 'Tablette Android puissante avec S Pen inclus.',
      photos: [
        {
          id: '10',
          url: '/img-iphone.png',
          filename: 'tab7_1.jpg',
          mimeType: 'image/jpeg',
          size: 1150000,
          order: 1,
          productId: '6',
        },
        {
          id: '11',
          url: '/img-iphone.png',
          filename: 'tab7_2.jpg',
          mimeType: 'image/jpeg',
          size: 1000000,
          order: 2,
          productId: '6',
        },
      ],
      publishedAt: '2023-10-06T13:10:00Z',
      sellerPhone: '+225 01 02 03 04 10',
      sellerWhatsapp: '+225 01 02 03 04 10',
      isVip: false,
    },
    {
      id: '7',
      title: 'Appareil photo Canon EOS R5',
      description: 'Appareil photo hybride plein format avec vidéo 8K.',
      photos: [
        {
          id: '12',
          url: '/img-iphone.png',
          filename: 'eos5_1.jpg',
          mimeType: 'image/jpeg',
          size: 1400000,
          order: 1,
          productId: '7',
        },
        {
          id: '13',
          url: '/img-iphone.png',
          filename: 'eos5_2.jpg',
          mimeType: 'image/jpeg',
          size: 1350000,
          order: 2,
          productId: '7',
        },
        {
          id: '14',
          url: '/img-iphone.png',
          filename: 'eos5_3.jpg',
          mimeType: 'image/jpeg',
          size: 1250000,
          order: 3,
          productId: '7',
        },
      ],
      publishedAt: '2023-10-07T15:55:00Z',
      sellerPhone: '+225 01 02 03 04 11',
      sellerWhatsapp: '+225 01 02 03 04 11',
      isVip: true,
    },
    {
      id: '8',
      title: 'Console de jeux Sony PlayStation 5',
      description: 'Console de nouvelle génération avec SSD ultra-rapide.',
      photos: [
        {
          id: '15',
          url: '/img-iphone.png',
          filename: 'ps5_1.jpg',
          mimeType: 'image/jpeg',
          size: 1100000,
          order: 1,
          productId: '8',
        },
      ],
      publishedAt: '2023-10-08T12:05:00Z',
      sellerPhone: '+225 01 02 03 04 12',
      sellerWhatsapp: '+225 01 02 03 04 12',
      isVip: false,
    },
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.product = this.products.find((p) => p.id === id);
  }

  callSeller(phone: string) {
    window.alert('Numéro du vendeur : ' + phone);
  }

  getPrevPhotoId(currentId: string): string {
    if (!this.product) return '';
    const photos = this.product.photos;
    const currentIndex = photos.findIndex((p) => p.id === currentId);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : photos.length - 1;
    return photos[prevIndex].id;
  }

  getNextPhotoId(currentId: string): string {
    if (!this.product) return '';
    const photos = this.product.photos;
    const currentIndex = photos.findIndex((p) => p.id === currentId);
    const nextIndex = currentIndex < photos.length - 1 ? currentIndex + 1 : 0;
    return photos[nextIndex].id;
  }
}
