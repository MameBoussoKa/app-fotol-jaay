import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { DatePipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/product.model';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePhoneCall } from '@ng-icons/lucide';
import { faBrandWhatsapp } from '@ng-icons/font-awesome/brands';

@Component({
  selector: 'app-product-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  imports: [DatePipe, NgOptimizedImage, RouterLink, NgIcon],
  viewProviders: [provideIcons({ lucidePhoneCall, faBrandWhatsapp })],
})
export class ProductCard {
  product = input<Product>();

  showPhone(phone: string) {
    window.alert('Numéro du vendeur : ' + phone);
  }
}
