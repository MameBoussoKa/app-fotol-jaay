import { categoryRepository } from "../repositories/category.repository.js";
import { Category } from "@prisma/client";
import { PaginatedResponse } from "../types/api.types.js";

class CategoryService {
  async list(filters?: any): Promise<PaginatedResponse<Category>> {
    return categoryRepository.findAll(filters);
  }

  async get(id: string): Promise<Category | null> {
    return categoryRepository.findById(id);
  }

  async create(name: string): Promise<Category> {
    return categoryRepository.create({ name });
  }

  async update(id: string, data: Partial<Category>): Promise<Category> {
    const updated = await categoryRepository.update(id, data);
    if (!updated) throw new Error("Category not found or update failed");
    return updated;
  }

  async remove(id: string): Promise<void> {
    const ok = await categoryRepository.delete(id);
    if (!ok) throw new Error("Category not found or delete failed");
  }
}

export const categoryService = new CategoryService();
