import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../../core/services/user.service';

@Component({
  selector: 'app-admin-users',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-users.html',
  styleUrl: './admin-users.css',
})
export class AdminUsers implements OnInit {
  private userService = inject(UserService);

  users = signal<User[]>([]);
  filteredUsers = signal<User[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');

  // Filters
  roleFilter = signal<string>('all');
  searchTerm = signal<string>('');

  // Pagination
  currentPage = signal(1);
  pageSize = signal(10);
  totalUsers = signal(0);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    const filters: any = {
      page: this.currentPage(),
      limit: this.pageSize(),
    };

    if (this.roleFilter() !== 'all') {
      filters.role = this.roleFilter();
    }

    if (this.searchTerm()) {
      filters.search = this.searchTerm();
    }

    this.userService.getUsers(filters).subscribe({
      next: (response) => {
        this.users.set(response.users);
        this.filteredUsers.set(response.users);
        this.totalUsers.set(response.total);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(error.message);
        this.isLoading.set(false);
      },
    });
  }

  onRoleFilterChange(role: string) {
    this.roleFilter.set(role);
    this.currentPage.set(1);
    this.loadUsers();
  }

  onSearchChange(search: string) {
    this.searchTerm.set(search);
    this.currentPage.set(1);
    this.loadUsers();
  }

  updateUserRole(userId: string, newRole: string) {
    this.userService.updateUser(userId, { role: newRole as any }).subscribe({
      next: (updatedUser) => {
        this.updateUserInList(updatedUser);
      },
      error: (error) => {
        this.errorMessage.set(error.message);
      },
    });
  }

  deleteUser(userId: string) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.userService.deleteUser(userId).subscribe({
        next: () => {
          this.users.update((users) => users.filter((user) => user.id !== userId));
          this.filteredUsers.update((users) => users.filter((user) => user.id !== userId));
        },
        error: (error) => {
          this.errorMessage.set(error.message);
        },
      });
    }
  }

  private updateUserInList(updatedUser: User) {
    const currentUsers = this.users();
    const index = currentUsers.findIndex((u) => u.id === updatedUser.id);
    if (index !== -1) {
      currentUsers[index] = updatedUser;
      this.users.set([...currentUsers]);
      this.filteredUsers.set([...currentUsers]);
    }
  }

  getRoleBadgeClass(role: string): string {
    switch (role) {
      case 'ADMIN':
        return 'badge badge-primary';
      case 'MODERATOR':
        return 'badge badge-secondary';
      case 'VENDOR':
        return 'badge badge-accent';
      case 'VIP':
        return 'badge badge-info';
      case 'USER':
        return 'badge badge-neutral';
      default:
        return 'badge';
    }
  }

  getRoleText(role: string): string {
    switch (role) {
      case 'ADMIN':
        return 'Administrateur';
      case 'MODERATOR':
        return 'Modérateur';
      case 'VENDOR':
        return 'Vendeur';
      case 'VIP':
        return 'VIP';
      case 'USER':
        return 'Utilisateur';
      default:
        return role;
    }
  }
}
