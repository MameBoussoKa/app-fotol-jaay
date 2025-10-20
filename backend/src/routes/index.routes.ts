import { Router } from "express";
import authRouter from "./auth.routes.js";
import productsRouter from "./product.routes.js";
import categoriesRouter from "./categories.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/products", productsRouter);
router.use("/categories", categoriesRouter);

export default router;
