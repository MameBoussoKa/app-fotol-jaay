import { Product, ProductStatus, UserRole } from "@prisma/client";
import { productRepository } from "../repositories/product.repository.js";
import {
  FilterParams,
  PaginatedResponse,
  ProductFilters,
} from "../types/api.types.js";

class ProductService {
  async getAllProducts(
    filters?: ProductFilters
  ): Promise<PaginatedResponse<Product>> {
    return productRepository.findAll(filters);
  }

  async createProduct(userId: string, data: any): Promise<Product> {
    return productRepository.create({
      ...data,
      userId,
      status: ProductStatus.PENDING,
    });
  }

  async getProductById(
    id: string,
    incrementView: boolean = false
  ): Promise<Product | null> {
    const product = await productRepository.findById(id);

    if (product && incrementView && product.status === ProductStatus.APPROVED) {
      await productRepository.incrementViewCount(id);
    }

    return product;
  }

  async updateProduct(
    id: string,
    userId: string,
    userRole: UserRole,
    data: Partial<Product>
  ): Promise<Product> {
    const product = await productRepository.findById(id);

    if (!product) {
      throw new Error("Produit non trouvé");
    }

    // Vérifier les permissions
    if (
      product.userId !== userId &&
      userRole !== UserRole.ADMIN &&
      userRole !== UserRole.MODERATOR
    ) {
      throw new Error("Non autorisé à modifier ce produit");
    }

    // Seul le propriétaire peut modifier (pas les modérateurs)
    if (product.userId !== userId) {
      throw new Error("Seul le propriétaire peut modifier ce produit");
    }

    const updated = await productRepository.update(id, data);
    if (!updated) {
      throw new Error("Échec de la mise à jour du produit");
    }

    return updated;
  }

  async deleteProduct(
    id: string,
    userId: string,
    userRole: UserRole
  ): Promise<boolean> {
    const product = await productRepository.findById(id);

    if (!product) {
      throw new Error("Produit non trouvé");
    }

    // Propriétaire, modérateur ou admin peuvent supprimer
    if (
      product.userId !== userId &&
      userRole !== UserRole.ADMIN &&
      userRole !== UserRole.MODERATOR
    ) {
      throw new Error("Non autorisé à supprimer ce produit");
    }

    return productRepository.delete(id);
  }

  async republishProduct(id: string, userId: string): Promise<Product> {
    const product = await productRepository.findById(id);

    if (!product) {
      throw new Error("Produit non trouvé");
    }

    if (product.userId !== userId) {
      throw new Error("Non autorisé à republier ce produit");
    }

    if (product.status === ProductStatus.APPROVED) {
      throw new Error("Le produit est déjà actif");
    }

    const republished = await productRepository.republish(id);
    if (!republished) {
      throw new Error("Échec de la republication");
    }

    return republished;
  }

  async getUserProducts(
    userId: string,
    filters?: ProductFilters
  ): Promise<PaginatedResponse<Product>> {
    return productRepository.findByUserId(userId, filters);
  }

  async moderateProduct(
    id: string,
    status: ProductStatus,
    moderatorId: string,
    reason?: string
  ): Promise<Product> {
    const product = await productRepository.findById(id);

    if (!product) {
      throw new Error("Produit non trouvé");
    }

    if (product.status !== ProductStatus.PENDING) {
      throw new Error("Ce produit a déjà été modéré");
    }

    const updated = await productRepository.updateStatus(id, status);
    if (!updated) {
      throw new Error("Échec de la modération");
    }

    // TODO: Créer un log de modération et envoyer une notification

    return updated;
  }

  async expireOldProducts(): Promise<number> {
    const expiredProducts = await productRepository.findExpiredProducts();

    if (expiredProducts.length === 0) {
      return 0;
    }

    const ids = expiredProducts.map((p) => p.id);
    return productRepository.updateMany(ids, { status: ProductStatus.EXPIRED });
  }

  async getExpiringProducts(
    daysBeforeExpiration: number = 2
  ): Promise<Product[]> {
    return productRepository.findExpiringProducts(daysBeforeExpiration);
  }

  async toggleVipStatus(id: string, isVip: boolean): Promise<Product> {
    const updated = await productRepository.markAsVip(id, isVip);
    if (!updated) {
      throw new Error("Produit non trouvé");
    }
    return updated;
  }
}

export const productService = new ProductService();
