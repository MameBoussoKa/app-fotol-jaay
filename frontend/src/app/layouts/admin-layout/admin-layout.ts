import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-layout',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {
  private router = inject(Router);

  isSidebarOpen = true;

  navigationItems = [
    {
      name: 'Tableau de bord',
      href: '/admin',
      icon: 'fas fa-tachometer-alt',
      exact: true,
    },
    {
      name: 'Produits',
      href: '/admin/products',
      icon: 'fas fa-box',
      exact: false,
    },
    {
      name: 'Catégories',
      href: '/admin/categories',
      icon: 'fas fa-tags',
      exact: false,
    },
    {
      name: 'Utilisateurs',
      href: '/admin/users',
      icon: 'fas fa-users',
      exact: false,
    },
  ];

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout() {
    // TODO: Implement logout logic
    this.router.navigate(['/']);
  }
}
