import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CategoryService, Category } from '../../../core/services/category.service';

@Component({
  selector: 'app-admin-categories',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-categories.html',
  styleUrl: './admin-categories.css',
})
export class AdminCategories implements OnInit {
  private categoryService = inject(CategoryService);

  categories = signal<Category[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');
  showAddModal = signal(false);
  showEditModal = signal(false);
  editingCategory = signal<Category | null>(null);

  // Form data
  newCategory = signal({
    name: '',
    description: '',
  });

  editCategory = signal({
    name: '',
    description: '',
  });

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(error.message);
        this.isLoading.set(false);
      },
    });
  }

  openAddModal() {
    this.newCategory.set({ name: '', description: '' });
    this.showAddModal.set(true);
  }

  closeAddModal() {
    this.showAddModal.set(false);
  }

  openEditModal(category: Category) {
    this.editingCategory.set(category);
    this.editCategory.set({
      name: category.name,
      description: category.description || '',
    });
    this.showEditModal.set(true);
  }

  closeEditModal() {
    this.showEditModal.set(false);
    this.editingCategory.set(null);
  }

  addCategory() {
    if (!this.newCategory().name.trim()) return;

    this.categoryService.createCategory(this.newCategory()).subscribe({
      next: (category) => {
        this.categories.update((categories) => [...categories, category]);
        this.closeAddModal();
      },
      error: (error) => {
        this.errorMessage.set(error.message);
      },
    });
  }

  updateCategory() {
    if (!this.editingCategory() || !this.editCategory().name.trim()) return;

    const categoryId = this.editingCategory()!.id;
    this.categoryService.updateCategory(categoryId, this.editCategory()).subscribe({
      next: (updatedCategory) => {
        this.categories.update((categories) =>
          categories.map((cat) => (cat.id === categoryId ? updatedCategory : cat))
        );
        this.closeEditModal();
      },
      error: (error) => {
        this.errorMessage.set(error.message);
      },
    });
  }

  deleteCategory(category: Category) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la catégorie "${category.name}" ?`)) {
      this.categoryService.deleteCategory(category.id).subscribe({
        next: () => {
          this.categories.update((categories) =>
            categories.filter((cat) => cat.id !== category.id)
          );
        },
        error: (error) => {
          this.errorMessage.set(error.message);
        },
      });
    }
  }
}
