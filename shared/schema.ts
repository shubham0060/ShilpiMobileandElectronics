import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Admin user for authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Product categories
export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;

// Products
export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  salePrice: decimal("sale_price", { precision: 10, scale: 2 }),
  onSale: boolean("on_sale").notNull().default(false),
  saleStartDate: text("sale_start_date"),
  saleEndDate: text("sale_end_date"),
  featured: boolean("featured").notNull().default(false),
  categoryId: varchar("category_id").notNull(),
  images: text("images").array().notNull().default(sql`ARRAY[]::text[]`),
  stock: integer("stock").default(0),
  sku: text("sku"),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
}).extend({
  price: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: "Price must be a positive number",
  }),
  salePrice: z.union([
    z.string().refine((val) => val === "" || (!isNaN(parseFloat(val)) && parseFloat(val) > 0), {
      message: "Sale price must be a positive number",
    }),
    z.null()
  ]).optional(),
  saleStartDate: z.string().optional().nullable(),
  saleEndDate: z.string().optional().nullable(),
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Showcase section configuration
export const showcaseSection = pgTable("showcase_section", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull().default("Handpicked for You"),
  productIds: text("product_ids").array().notNull().default(sql`ARRAY[]::text[]`),
});

export const insertShowcaseSectionSchema = createInsertSchema(showcaseSection).omit({
  id: true,
});

export type InsertShowcaseSection = z.infer<typeof insertShowcaseSectionSchema>;
export type ShowcaseSection = typeof showcaseSection.$inferSelect;
