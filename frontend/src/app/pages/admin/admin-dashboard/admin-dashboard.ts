import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../../core/services/admin.service';
import { AdminStats } from '../../../models/admin.model';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  private adminService = inject(AdminService);

  stats = this.adminService.getAdminStats();
  currentDate = new Date().toLocaleString('fr-FR');

  ngOnInit() {
    // Update stats when component initializes
    // In a real app, this would be called after fetching products from API
    this.updateStats();
  }

  private updateStats() {
    // This would typically fetch products from the API
    // For now, we'll simulate with the service
    this.adminService.updateStats([]);
  }

  getPendingPercentage(): number {
    const total = this.stats().totalProducts;
    return total > 0 ? Math.round((this.stats().pendingProducts / total) * 100) : 0;
  }

  getApprovedPercentage(): number {
    const total = this.stats().totalProducts;
    return total > 0 ? Math.round((this.stats().approvedProducts / total) * 100) : 0;
  }

  getRejectedPercentage(): number {
    const total = this.stats().totalProducts;
    return total > 0 ? Math.round((this.stats().rejectedProducts / total) * 100) : 0;
  }

  getActiveUsersPercentage(): number {
    const total = this.stats().totalUsers;
    return total > 0 ? Math.round((this.stats().activeUsers / total) * 100) : 0;
  }
}
