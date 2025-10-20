import { Router } from "express";

import { authController } from "../controllers/auth.controller.js";
import { loginSchema, registerSchema } from "../validators/auth.validator.js";
import validateSchema from "../middlewares/validateSchema.middleware.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/login", validateSchema(loginSchema), authController.login);
router.post(
  "/register",
  validateSchema(registerSchema),
  authController.register
);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authController.logout);

// Route protégée pour récupérer le profil utilisateur
router.get(
  "/profile",
  authMiddleware.authenticate.bind(authMiddleware),
  authController.getProfile
);

export default router;
