// validators/product.validator.ts
import { z } from "zod";

const ProductSchema = z.object({
  id: z.uuid("ID de produit invalide"),
  title: z
    .string()
    .min(5, "Le titre doit contenir au moins 5 caractères")
    .max(100, "Le titre ne doit pas dépasser 100 caractères"),
  description: z
    .string()
    .min(20, "La description doit contenir au moins 20 caractères")
    .max(2000, "La description ne doit pas dépasser 2000 caractères")
    .nullable()
    .optional(),

  price: z.number().positive("Le prix doit être positif"),
  condition: z.enum(["NEW", "USED", "REFURBISHED", "DAMAGED"]).default("NEW"),
  location: z
    .enum([
      "DAKAR",
      "SAINT_LOUIS",
      "ZIGUINCHOR",
      "KAOLACK",
      "THIES",
      "LOUGA",
      "TAMBACOUNDA",
      "KEDOUGOU",
      "KOLDA",
      "FATICK",
      "DIOURBEL",
      "MATAM",
      "KAFFRINE",
      "SEDHIOU",
    ])
    .optional(),
  photos: z.array(z.url("URL d'image invalide")).min(1).optional(),
  status: z
    .enum(["PENDING", "APPROVED", "REJECTED", "EXPIRED"])
    .nullable()
    .optional(),
  isVip: z.boolean().nullable().optional(),
  categoryId: z.string().uuid().nullable().optional(),
  userId: z.uuid("ID d'utilisateur invalide").optional(),
  publishedAt: z.date().nullable().optional(),
  viewCount: z.number().nonnegative().nullable().optional(),
  createdAt: z.date().nullable().optional(),
  updatedAt: z.date().nullable().optional(),
  expiresAt: z.date().nullable().optional(),
});

export const createProductSchema = ProductSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  publishedAt: true,
  userId: true, // userId is provided by auth middleware
});

export const updateProductSchema = ProductSchema.partial();

export const productQuerySchema = z.object({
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
  status: z.enum(["PENDING", "APPROVED", "REJECTED", "EXPIRED"]).optional(),
  isVip: z
    .string()
    .transform((val) => val === "true")
    .optional(),
  userId: z.uuid().optional(),
  categoryId: z.uuid().optional(),
  sortBy: z
    .enum(["publishedAt", "viewCount", "price", "title"])
    .optional()
    .default("publishedAt"),
  order: z.enum(["asc", "desc"]).optional().default("desc"),
});

export const republishProductSchema = z.object({
  productId: z.uuid("ID de produit invalide"),
});
