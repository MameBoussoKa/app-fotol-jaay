import { Injectable, signal } from '@angular/core';
import { AdminStats, Category, User, AdminAction } from '../../models/admin.model';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private adminStats = signal<AdminStats>({
    totalProducts: 0,
    pendingProducts: 0,
    approvedProducts: 0,
    rejectedProducts: 0,
    totalUsers: 0,
    activeUsers: 0,
    totalCategories: 0,
  });

  private categories = signal<Category[]>([
    {
      id: '1',
      name: 'Électronique',
      icon: 'fas fa-laptop',
      description: 'Téléphones, ordinateurs, accessoires électroniques',
      productCount: 15,
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
    },
    {
      id: '2',
      name: 'Vêtements',
      icon: 'fas fa-tshirt',
      description: 'Mode homme, femme, enfants',
      productCount: 8,
      isActive: true,
      createdAt: '2024-01-16T14:30:00Z',
    },
    {
      id: '3',
      name: 'Maison & Jardin',
      icon: 'fas fa-home',
      description: 'Décoration, meubles, jardinage',
      productCount: 12,
      isActive: true,
      createdAt: '2024-01-17T09:15:00Z',
    },
  ]);

  private users = signal<User[]>([
    {
      id: '1',
      name: 'Alice Dupont',
      email: 'alice@example.com',
      phone: '+33123456789',
      role: 'seller',
      status: 'active',
      createdAt: '2024-01-10T08:00:00Z',
      lastLogin: '2024-01-20T16:45:00Z',
      productCount: 5,
      totalSales: 1250.5,
    },
    {
      id: '2',
      name: 'Bob Martin',
      email: 'bob@example.com',
      role: 'buyer',
      status: 'active',
      createdAt: '2024-01-12T12:30:00Z',
      lastLogin: '2024-01-19T10:20:00Z',
      productCount: 0,
    },
    {
      id: '3',
      name: 'Charlie Wilson',
      email: 'charlie@example.com',
      phone: '+33198765432',
      role: 'seller',
      status: 'suspended',
      createdAt: '2024-01-08T15:45:00Z',
      lastLogin: '2024-01-18T14:10:00Z',
      productCount: 3,
      totalSales: 890.25,
    },
  ]);

  private adminActions = signal<AdminAction[]>([
    {
      id: '1',
      type: 'approve_product',
      description: 'Produit "iPhone 15 Pro" approuvé',
      performedBy: 'Admin',
      performedAt: '2024-01-20T10:30:00Z',
      targetId: 'prod-1',
      targetType: 'product',
    },
    {
      id: '2',
      type: 'reject_product',
      description: 'Produit "Télévision 4K" rejeté - Images de mauvaise qualité',
      performedBy: 'Admin',
      performedAt: '2024-01-20T09:15:00Z',
      targetId: 'prod-2',
      targetType: 'product',
    },
    {
      id: '3',
      type: 'suspend_user',
      description: 'Utilisateur suspendu pour violation des règles',
      performedBy: 'Admin',
      performedAt: '2024-01-19T16:45:00Z',
      targetId: 'user-3',
      targetType: 'user',
    },
  ]);

  // Getters
  getAdminStats() {
    return this.adminStats.asReadonly();
  }

  getCategories() {
    return this.categories.asReadonly();
  }

  getUsers() {
    return this.users.asReadonly();
  }

  getAdminActions() {
    return this.adminActions.asReadonly();
  }

  // Methods
  updateCategory(categoryId: string, updates: Partial<Category>) {
    this.categories.update((categories) =>
      categories.map((cat) => (cat.id === categoryId ? { ...cat, ...updates } : cat))
    );
  }

  toggleCategoryStatus(categoryId: string) {
    this.categories.update((categories) =>
      categories.map((cat) => (cat.id === categoryId ? { ...cat, isActive: !cat.isActive } : cat))
    );
  }

  addCategory(category: Omit<Category, 'id' | 'createdAt'>) {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    this.categories.update((categories) => [...categories, newCategory]);
  }

  deleteCategory(categoryId: string) {
    this.categories.update((categories) => categories.filter((cat) => cat.id !== categoryId));
  }

  updateUserStatus(userId: string, status: User['status']) {
    this.users.update((users) =>
      users.map((user) => (user.id === userId ? { ...user, status } : user))
    );
  }

  // Simulate updating stats based on actions
  updateStats(products: Product[]) {
    const stats: AdminStats = {
      totalProducts: products.length,
      pendingProducts: products.filter((p) => p.status === 'PENDING').length,
      approvedProducts: products.filter((p) => p.status === 'APPROVED').length,
      rejectedProducts: products.filter((p) => p.status === 'REJECTED').length,
      totalUsers: this.users().length,
      activeUsers: this.users().filter((u) => u.status === 'active').length,
      totalCategories: this.categories().length,
    };
    this.adminStats.set(stats);
  }

  // Add admin action
  addAdminAction(action: Omit<AdminAction, 'id' | 'performedAt'>) {
    const newAction: AdminAction = {
      ...action,
      id: Date.now().toString(),
      performedAt: new Date().toISOString(),
    };
    this.adminActions.update((actions) => [newAction, ...actions]);
  }
}
