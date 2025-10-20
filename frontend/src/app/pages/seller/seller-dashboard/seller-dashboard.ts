import { Component } from '@angular/core';
import { ProductCreate } from '../product-create/product-create';
import { MyProducts } from '../my-products/my-products';

@Component({
  selector: 'app-seller-dashboard',
  imports: [ProductCreate, MyProducts],
  templateUrl: './seller-dashboard.html',
  styleUrl: './seller-dashboard.css',
})
export class SellerDashboard {
  activeTab: 'create' | 'products' = 'create';

  setActiveTab(tab: 'create' | 'products') {
    this.activeTab = tab;
  }
}
