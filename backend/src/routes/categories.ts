import { Router } from "express";
import { categoryController } from "../controllers/category.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", categoryController.list.bind(categoryController));
router.get("/:id", categoryController.get.bind(categoryController));

// Admin only: create, update, delete
router.post(
  "/",
  authMiddleware.authenticate.bind(authMiddleware),
  (req, res, next) => {
    // require admin role
    req.body.roles = ["ADMIN"];
    return authMiddleware.authorize.bind(authMiddleware)(req, res, next);
  },
  categoryController.create.bind(categoryController)
);

router.put(
  "/:id",
  authMiddleware.authenticate.bind(authMiddleware),
  (req, res, next) => {
    req.body.roles = ["ADMIN"];
    return authMiddleware.authorize.bind(authMiddleware)(req, res, next);
  },
  categoryController.update.bind(categoryController)
);

router.delete(
  "/:id",
  authMiddleware.authenticate.bind(authMiddleware),
  (req, res, next) => {
    req.body.roles = ["ADMIN"];
    return authMiddleware.authorize.bind(authMiddleware)(req, res, next);
  },
  categoryController.remove.bind(categoryController)
);

export default router;
