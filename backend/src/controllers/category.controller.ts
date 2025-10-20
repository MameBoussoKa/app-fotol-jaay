import { Request, Response, NextFunction } from "express";
import { categoryService } from "../services/category.service.js";
import {
  createCategorySchema,
  updateCategorySchema,
} from "../validators/category.validator.js";

class CategoryController {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { categoryQuerySchema } = await import(
        "../validators/category.validator.js"
      );
      const filters = categoryQuerySchema.parse(req.query);

      const result = await categoryService.list(filters);
      res.json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!id)
        return res.status(400).json({ success: false, message: "id manquant" });
      const item = await categoryService.get(String(id));
      if (!item)
        return res.status(404).json({ success: false, message: "Not found" });
      res.json({ success: true, data: item });
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = createCategorySchema.parse(req.body);
      const item = await categoryService.create(name);
      res.status(201).json({ success: true, data: item });
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!id)
        return res.status(400).json({ success: false, message: "id manquant" });
      const payload = updateCategorySchema.parse(req.body);
      const item = await categoryService.update(String(id), payload as any);
      res.json({ success: true, data: item });
    } catch (err) {
      next(err);
    }
  }

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!id)
        return res.status(400).json({ success: false, message: "id manquant" });
      await categoryService.remove(String(id));
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  }
}

export const categoryController = new CategoryController();
