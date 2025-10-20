import prisma from "../config/database.js";
import { Category } from "@prisma/client";
import { PaginatedResponse } from "../types/api.types.js";

type CategoryFilters = {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: "name" | "createdAt";
  order?: "asc" | "desc";
};

class CategoryRepository {
  async findAll(
    filters?: CategoryFilters
  ): Promise<PaginatedResponse<Category>> {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters?.search) {
      where.name = { contains: filters.search };
    }

    const orderBy: any = {};
    orderBy[filters?.sortBy || "name"] = filters?.order || "asc";

    const [items, total] = await Promise.all([
      prisma.category.findMany({ where, orderBy, skip, take: limit }),
      prisma.category.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string): Promise<Category | null> {
    return prisma.category.findUnique({ where: { id } });
  }

  async create(data: { name: string }): Promise<Category> {
    return prisma.category.create({ data });
  }

  async update(id: string, data: Partial<Category>): Promise<Category | null> {
    try {
      return prisma.category.update({ where: { id }, data });
    } catch (err) {
      return null;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await prisma.category.delete({ where: { id } });
      return true;
    } catch (err) {
      return false;
    }
  }
}

export const categoryRepository = new CategoryRepository();
