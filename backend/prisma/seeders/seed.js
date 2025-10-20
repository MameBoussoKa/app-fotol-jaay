#!/usr/bin/env node
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function run() {
  console.log("Running seed script...");

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@fotoljay.com" },
    update: {},
    create: {
      email: "admin@fotoljay.com",
      password: adminPassword,
      firstName: "Admin",
      lastName: "Fotol",
      role: "ADMIN",
    },
  });

  console.log("Created admin:", admin.email);

  // Create vendor user
  const vendorPassword = await bcrypt.hash("vendor123", 10);
  const vendor = await prisma.user.upsert({
    where: { email: "vendor@fotoljay.com" },
    update: {},
    create: {
      email: "vendor@fotoljay.com",
      password: vendorPassword,
      firstName: "Vendor",
      lastName: "User",
      role: "VENDOR",
    },
  });

  console.log("Created vendor:", vendor.email);

  // Create moderator user
  const modPassword = await bcrypt.hash("moderator123", 10);
  const moderator = await prisma.user.upsert({
    where: { email: "moderator@fotoljay.com" },
    update: {},
    create: {
      email: "moderator@fotoljay.com",
      password: modPassword,
      firstName: "Mod",
      lastName: "User",
      role: "MODERATOR",
    },
  });

  console.log("Created moderator:", moderator.email);

  // Create categories
  const categories = ["Électronique", "Vêtements", "Maison & Jardin", "Livres", "Meubles", "Téléphones & Tablettes", "Ordinateurs & Laptops"];
  const createdCategories = [];
  for (const name of categories) {
    const cat = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    createdCategories.push(cat);
  }
  console.log("Categories:", createdCategories.map((c) => c.name).join(", "));

  // Create sample products for vendor
  const cities = ["DAKAR", "THIES", "SAINT_LOUIS", "ZIGUINCHOR"];
  for (let i = 1; i <= 5; i++) {
    const product = await prisma.product.create({
      data: {
        title: `Produit vendeur ${i}`,
        description: `Description du produit vendeur ${i}`,
        price: 19.99 * i,
        location: cities[(i - 1) % cities.length],
        userId: vendor.id,
        categoryId: createdCategories[(i - 1) % createdCategories.length].id,
        status: i % 2 === 0 ? "PENDING" : "APPROVED",
        isVip: i === 1,
      },
    });

    await prisma.photo.create({
      data: {
        url: `/uploads/vendor-seed-${i}.jpg`,
        filename: `vendor-seed-${i}.jpg`,
        mimeType: "image/jpeg",
        size: 23456,
        order: 0,
        productId: product.id,
      },
    });
  }

  console.log("Seed finished.");
}

run()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
