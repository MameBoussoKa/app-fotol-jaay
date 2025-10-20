import { Routes } from '@angular/router';
import { LoginPage } from './pages/auth/login-page/login-page';
import { RegisterPage } from './pages/auth/register-page/register-page';
import { ProductList } from './pages/products/product-list/product-list';
import { ProductDetail } from './pages/products/product-detail/product-detail';
import { SellerDashboard } from './pages/seller/seller-dashboard/seller-dashboard';
import { AdminDashboard } from './pages/admin/admin-dashboard/admin-dashboard';
import { AdminProducts } from './pages/admin/admin-products/admin-products';
import { AdminCategories } from './pages/admin/admin-categories/admin-categories';
import { AdminUsers } from './pages/admin/admin-users/admin-users';
import { Layout } from './shared/components/layout/layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { VendorGuard } from './core/guards/vendor.guard';

export const routes: Routes = [
  { path: 'auth/login', component: LoginPage },
  { path: 'auth/register', component: RegisterPage },
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: ProductList },
      { path: 'product/:id', component: ProductDetail },
      {
        path: 'seller',
        component: SellerDashboard,
        canActivate: [AuthGuard, VendorGuard],
      },
    ],
  },
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [AuthGuard, RoleGuard],
    children: [
      { path: '', component: AdminDashboard },
      { path: 'products', component: AdminProducts },
      { path: 'categories', component: AdminCategories },
      { path: 'users', component: AdminUsers },
    ],
  },
  { path: '**', redirectTo: '' },
];
