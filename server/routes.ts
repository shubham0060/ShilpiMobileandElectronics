import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertCategorySchema, insertShowcaseSectionSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import multer from "multer";
import { randomUUID } from "crypto";
import path from "path";
import fs from "fs";
import { metrics } from "./metrics";
import rateLimit from "express-rate-limit";

const JWT_SECRET = process.env.SESSION_SECRET || "shilpi-mobile-electronics-secret-key";

// Configure Multer for image uploads
const uploadDir = path.join(process.cwd(), "uploads", "products");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const imageStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${randomUUID()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage: imageStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// Middleware to verify JWT token
function authenticateAdmin(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: "Invalid or expired token" });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve uploaded images
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

  // Initialize default admin user if doesn't exist
  const initializeAdmin = async () => {
    const existingAdmin = await storage.getUserByUsername("admin");
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await storage.createUser({
        username: "admin",
        password: hashedPassword,
      });
      console.log("Default admin user created (username: admin, password: admin123)");
    }

    // Initialize default categories if don't exist
    const existingCategories = await storage.getAllCategories();
    if (existingCategories.length === 0) {
      const defaultCategories = [
        { name: "Mobile Phones", slug: "mobile-phones" },
        { name: "Accessories", slug: "accessories" },
        { name: "Laptops", slug: "laptops" },
        { name: "TVs", slug: "tvs" },
        { name: "Refrigerators", slug: "refrigerators" },
      ];
      for (const category of defaultCategories) {
        await storage.createCategory(category);
      }
      console.log("Default categories created");
    }

    // Initialize showcase section if doesn't exist
    const existingShowcase = await storage.getShowcaseSection();
    if (!existingShowcase) {
      await storage.updateShowcaseSection({
        title: "Handpicked for You",
        productIds: [],
      });
      console.log("Default showcase section created");
    }
  };

  await initializeAdmin();

  // Admin Authentication Routes
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.json({ token, user: { id: user.id, username: user.username } });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  // Validate token endpoint
  app.get("/api/admin/validate", authenticateAdmin, (req, res) => {
    res.json({ valid: true });
  });

  // Image Upload endpoint
  app.post("/api/upload", authenticateAdmin, upload.array("images", 5), (req, res) => {
    try {
      const files = req.files as Express.Multer.File[];
      if (!files || files.length === 0) {
        return res.status(400).json({ error: "No files uploaded" });
      }

      const urls = files.map(file => `/uploads/products/${file.filename}`);
      res.json({ urls });
    } catch (error: any) {
      console.error("Image upload error:", error);
      res.status(500).json({ error: error.message || "Failed to upload images" });
    }
  });

  // Product Routes
  app.get("/api/products", async (req, res) => {
    try {
      const { featured, category, onSale } = req.query;
      let products = await storage.getAllProducts();

      // Filter by featured
      if (featured === "true" || featured === "1") {
        products = products.filter(p => p.featured);
      }

      // Filter by on sale
      if (onSale === "true" || onSale === "1") {
        products = products.filter(p => p.onSale);
      }

      // Filter by category slug
      if (category) {
        const categoryData = await storage.getCategoryBySlug(category as string);
        if (categoryData) {
          products = products.filter(p => p.categoryId === categoryData.id);
        }
      }

      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", authenticateAdmin, async (req, res) => {
    try {
      // Validate request body with Zod schema
      const validated = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validated);
      res.status(201).json(product);
    } catch (error: any) {
      console.error("Error creating product:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(400).json({ error: error.message || "Failed to create product" });
    }
  });

  app.put("/api/products/:id", authenticateAdmin, async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      // Validate request body with Zod schema (partial for updates)
      const validated = insertProductSchema.partial().parse(req.body);
      const updated = await storage.updateProduct(req.params.id, validated);
      res.json(updated);
    } catch (error: any) {
      console.error("Error updating product:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(400).json({ error: error.message || "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", authenticateAdmin, async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      await storage.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // Category Routes
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:id", async (req, res) => {
    try {
      const category = await storage.getCategoryById(req.params.id);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      console.error("Error fetching category:", error);
      res.status(500).json({ error: "Failed to fetch category" });
    }
  });

  app.post("/api/categories", authenticateAdmin, async (req, res) => {
    try {
      // Validate request body with Zod schema
      const validated = insertCategorySchema.parse(req.body);
      
      // Check if slug already exists
      const existing = await storage.getCategoryBySlug(validated.slug);
      if (existing) {
        return res.status(400).json({ error: "Category with this slug already exists" });
      }

      const category = await storage.createCategory(validated);
      res.status(201).json(category);
    } catch (error: any) {
      console.error("Error creating category:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(400).json({ error: error.message || "Failed to create category" });
    }
  });

  app.delete("/api/categories/:id", authenticateAdmin, async (req, res) => {
    try {
      const category = await storage.getCategoryById(req.params.id);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }

      // Check if any products use this category
      const products = await storage.getAllProducts();
      const hasProducts = products.some(p => p.categoryId === req.params.id);
      if (hasProducts) {
        return res.status(400).json({ error: "Cannot delete category with existing products" });
      }

      await storage.deleteCategory(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting category:", error);
      res.status(500).json({ error: "Failed to delete category" });
    }
  });

  // Showcase Section Routes
  app.get("/api/showcase", async (req, res) => {
    try {
      const showcase = await storage.getShowcaseSection();
      res.json(showcase || { title: "Handpicked for You", productIds: [] });
    } catch (error) {
      console.error("Error fetching showcase:", error);
      res.status(500).json({ error: "Failed to fetch showcase section" });
    }
  });

  app.put("/api/showcase", authenticateAdmin, async (req, res) => {
    try {
      // Validate request body with Zod schema
      const validated = insertShowcaseSectionSchema.parse(req.body);
      const showcase = await storage.updateShowcaseSection(validated);
      res.json(showcase);
    } catch (error: any) {
      console.error("Error updating showcase:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      res.status(400).json({ error: error.message || "Failed to update showcase section" });
    }
  });

  // Metrics endpoint - rate limited to 30 requests per minute per IP
  const metricsLimiter = rateLimit({ windowMs: 60 * 1000, limit: 30 });
  app.get("/api/metrics", metricsLimiter, authenticateAdmin, (req, res) => {
    res.json({ apiRequestCount: metrics.apiRequestCount });
  });

  const httpServer = createServer(app);
  return httpServer;
}
