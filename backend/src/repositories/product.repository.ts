import { Prisma, Product, ProductStatus } from "@prisma/client";
import { BaseRepository } from "./base.repository.js";
import prisma from "../config/database.js";
import {
  FilterParams,
  PaginatedResponse,
  ProductFilters,
} from "../types/api.types.js";

// NOTE: After changing the Prisma schema, regenerate the Prisma client with `npx prisma generate`.
// For the moment we relax the typed include payload to avoid compile errors.
export type ProductWithRelations = any;

class ProductRepository implements BaseRepository<Product> {
  async findAll(filters?: ProductFilters): Promise<PaginatedResponse<Product>> {
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const where = this.buildWhereClause(filters);
    const orderBy = this.buildOrderByClause(filters);

    const [items, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              phone: true,
              email: true,
            },
          },
          photos: { orderBy: { order: "asc" } },
          category: true,
        } as any,
      }),
      prisma.product.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async create(
    data: Omit<Product, "id" | "createdAt" | "updatedAt">
  ): Promise<Product> {
    return prisma.product.create({
      data: {
        ...data,
      },
    });
  }

  async findById(id: string): Promise<ProductWithRelations | null> {
    return prisma.product.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
          },
        },
        photos: { orderBy: { order: "asc" } },
        category: true,
      } as any,
    });
  }

  async update(id: string, data: Partial<Product>): Promise<Product | null> {
    try {
      return await prisma.product.update({
        where: { id },
        data,
      });
    } catch (error) {
      return null;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await prisma.product.delete({ where: { id } });
      return true;
    } catch (error) {
      return false;
    }
  }

  async exists(id: string): Promise<boolean> {
    const count = await prisma.product.count({ where: { id } });
    return count > 0;
  }

  async count(filters?: ProductFilters): Promise<number> {
    const where = this.buildWhereClause(filters);
    return prisma.product.count({ where });
  }

  // Méthodes spécifiques aux produits
  async findByUserId(
    userId: string,
    filters?: ProductFilters
  ): Promise<PaginatedResponse<Product>> {
    return this.findAll({ ...filters, userId });
  }

  async findExpiredProducts(): Promise<Product[]> {
    return prisma.product.findMany({
      where: {
        expiresAt: { lte: new Date() },
        status: { not: ProductStatus.EXPIRED },
      },
    });
  }

  async findExpiringProducts(
    daysBeforeExpiration: number = 2
  ): Promise<Product[]> {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + daysBeforeExpiration);

    return prisma.product.findMany({
      where: {
        expiresAt: { lte: expirationDate, gte: new Date() },
        status: ProductStatus.APPROVED,
      },
      include: {
        user: true,
      },
    });
  }

  async incrementViewCount(id: string): Promise<void> {
    await prisma.product.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });
  }

  async republish(id: string): Promise<Product | null> {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    try {
      return await prisma.product.update({
        where: { id },
        data: {
          publishedAt: new Date(),
          expiresAt,
          status: ProductStatus.PENDING,
        },
      });
    } catch (error) {
      return null;
    }
  }

  async updateStatus(
    id: string,
    status: ProductStatus
  ): Promise<Product | null> {
    return this.update(id, { status });
  }

  async markAsVip(id: string, isVip: boolean): Promise<Product | null> {
    return this.update(id, { isVip });
  }

  async updateMany(ids: string[], data: Partial<Product>): Promise<number> {
    const result = await prisma.product.updateMany({
      where: { id: { in: ids } },
      data,
    });
    return result.count;
  }

  // Méthodes privées
  private buildWhereClause(filters?: ProductFilters): Prisma.ProductWhereInput {
    if (!filters) return {};

    const where: Prisma.ProductWhereInput = {};

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search /*, mode: 'insensitive' */ } },
        {
          description: { contains: filters.search /*, mode: 'insensitive' */ },
        },
      ];
    }

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.isVip !== undefined) {
      where.isVip = filters.isVip;
    }

    if (filters.userId) {
      where.userId = filters.userId;
    }

    if (filters.categoryId) {
      (where as any).categoryId = filters.categoryId;
    }

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      where.price = {};
      if (filters.minPrice !== undefined) {
        where.price.gte = filters.minPrice;
      }
      if (filters.maxPrice !== undefined) {
        where.price.lte = filters.maxPrice;
      }
    }

    return where;
  }

  private buildOrderByClause(
    filters?: ProductFilters
  ): Prisma.ProductOrderByWithRelationInput[] {
    const orderBy: Prisma.ProductOrderByWithRelationInput[] = [];

    // Priorité VIP toujours en premier
    orderBy.push({ isVip: "desc" });

    if (filters?.sortBy) {
      const order = filters.order || "desc";
      orderBy.push({ [filters.sortBy]: order });
    } else {
      orderBy.push({ publishedAt: "desc" });
    }

    return orderBy;
  }
}

export const productRepository = new ProductRepository();
