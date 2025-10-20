// ========================================
// controllers/product.controller.ts
// ========================================

import { Request, Response, NextFunction } from "express";
import {
  createProductSchema,
  updateProductSchema,
  productQuerySchema,
  republishProductSchema,
} from "../validators/product.validator.js";
import { ProductStatus } from "@prisma/client";
import { productService } from "../services/product.service.js";

export class ProductController {
  getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const filters = productQuerySchema.parse(req.query);
      const result = await productService.getAllProducts(filters);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  getProductById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id)
        return res.status(400).json({ success: false, message: "id manquant" });
      const incrementView = req.query.incrementView !== "false"; // Par défaut true

      const product = await productService.getProductById(
        String(id),
        incrementView
      );

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Produit non trouvé",
        });
      }

      res.json({
        success: true,
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user || !req.user.id)
        return res
          .status(401)
          .json({ success: false, message: "Utilisateur non authentifié" });
      const userId = String(req.user.id);

      const payload = createProductSchema.parse(req.body);
      const product = await productService.createProduct(userId, payload);

      res.status(201).json({
        success: true,
        message: "Produit créé avec succès. En attente de validation.",
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id)
        return res.status(400).json({ success: false, message: "id manquant" });
      if (!req.user || !req.user.id)
        return res
          .status(401)
          .json({ success: false, message: "Utilisateur non authentifié" });
      const userId = String(req.user.id);
      const userRole = req.user.role;
      const data = updateProductSchema.parse(req.body);

      // Remove undefined values and forbidden fields (like id)
      const cleanData: Record<string, any> = {};
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && key !== "id") cleanData[key] = value;
      });

      const product = await productService.updateProduct(
        String(id),
        userId,
        userRole,
        cleanData as any
      );

      res.json({
        success: true,
        message: "Produit mis à jour avec succès",
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id)
        return res.status(400).json({ success: false, message: "id manquant" });
      if (!req.user || !req.user.id)
        return res
          .status(401)
          .json({ success: false, message: "Utilisateur non authentifié" });
      const userId = String(req.user.id);
      const userRole = req.user.role;

      await productService.deleteProduct(String(id), userId, userRole);

      res.json({
        success: true,
        message: "Produit supprimé avec succès",
      });
    } catch (error) {
      next(error);
    }
  };

  republishProduct = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { productId } = republishProductSchema.parse(req.body);
      if (!req.user || !req.user.id)
        return res
          .status(401)
          .json({ success: false, message: "Utilisateur non authentifié" });
      const userId = String(req.user.id);

      const product = await productService.republishProduct(
        String(productId),
        userId
      );

      res.json({
        success: true,
        message: "Produit republié avec succès. En attente de validation.",
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  getUserProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user || !req.user.id)
        return res
          .status(401)
          .json({ success: false, message: "Utilisateur non authentifié" });
      const userId = String(req.user.id);
      const filters = productQuerySchema.parse(req.query);

      const result = await productService.getUserProducts(userId, filters);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  moderateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id)
        return res.status(400).json({ success: false, message: "id manquant" });
      const { action, reason } = req.body;
      if (!req.user || !req.user.id)
        return res
          .status(401)
          .json({ success: false, message: "Utilisateur non authentifié" });
      const moderatorId = String(req.user.id);

      const status =
        action === "APPROVED" ? ProductStatus.APPROVED : ProductStatus.REJECTED;
      const product = await productService.moderateProduct(
        String(id),
        status,
        moderatorId,
        reason
      );

      res.json({
        success: true,
        message: `Produit ${
          action === "APPROVED" ? "approuvé" : "rejeté"
        } avec succès`,
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  toggleVipStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id)
        return res.status(400).json({ success: false, message: "id manquant" });
      const { isVip } = req.body;

      const product = await productService.toggleVipStatus(
        String(id),
        Boolean(isVip)
      );

      res.json({
        success: true,
        message: `Statut VIP ${isVip ? "activé" : "désactivé"} avec succès`,
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };
}
