// ========================================
// routes/product.routes.ts (EXEMPLE)
// ========================================

import { Router } from "express";
import { ProductController } from "../controllers/product.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const productController = new ProductController();
const router = Router();

// Routes publiques
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

// Routes protégées (utilisateur authentifié)
router.post(
  "/",
  authMiddleware.authenticate.bind(authMiddleware),
  productController.createProduct
);
router.put(
  "/:id",
  authMiddleware.authenticate.bind(authMiddleware),
  productController.updateProduct
);
router.delete(
  "/:id",
  authMiddleware.authenticate.bind(authMiddleware),
  productController.deleteProduct
);
router.post(
  "/republish",
  authMiddleware.authenticate.bind(authMiddleware),
  productController.republishProduct
);
router.get(
  "/my/products",
  authMiddleware.authenticate.bind(authMiddleware),
  productController.getUserProducts
);

// Routes admin/modérateur
router.post(
  "/:id/moderate",
  authMiddleware.authenticate.bind(authMiddleware),
  authMiddleware.authorize.bind(authMiddleware),
  productController.moderateProduct
);
router.patch(
  "/:id/vip",
  authMiddleware.authenticate.bind(authMiddleware),
  authMiddleware.authorize.bind(authMiddleware),
  productController.toggleVipStatus
);

export default router;
