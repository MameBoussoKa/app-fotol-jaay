import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(2).max(100),
});

export const updateCategorySchema = z.object({
  name: z.string().min(2).max(100).optional(),
});

export const categoryQuerySchema = z.object({
  page: z
    .string()
    .transform((val) => parseInt(val))
    .pipe(z.number().positive())
    .optional()
    .default(1),
  limit: z
    .string()
    .transform((val) => parseInt(val))
    .pipe(z.number().positive().max(100))
    .optional()
    .default(10),
  search: z.string().optional(),
  sortBy: z.enum(["name", "createdAt"]).optional().default("name"),
  order: z.enum(["asc", "desc"]).optional().default("asc"),
});
