import { type User, type InsertUser, type Product, type InsertProduct, type Category, type InsertCategory, type ShowcaseSection, type InsertShowcaseSection } from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Product operations
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  // Category operations
  getAllCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  deleteCategory(id: string): Promise<void>;

  // Showcase section operations
  getShowcaseSection(): Promise<ShowcaseSection | undefined>;
  updateShowcaseSection(showcase: InsertShowcaseSection): Promise<ShowcaseSection>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private products: Map<string, Product> = new Map();
  private categories: Map<string, Category> = new Map();
  private showcase: ShowcaseSection | undefined = undefined;

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((u) => u.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: crypto.randomUUID(),
      ...insertUser,
    };
    this.users.set(user.id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const product: Product = {
      id: crypto.randomUUID(),
      onSale: false,
      featured: false,
      stock: 0,
      sku: null,
      salePrice: null,
      images: [],
      ...insertProduct,
    };
    this.products.set(product.id, product);
    return product;
  }

  async updateProduct(id: string, partial: Partial<InsertProduct>): Promise<Product> {
    const existing = this.products.get(id);
    if (!existing) {
      throw new Error(`Product with id ${id} not found`);
    }
    const updated = { ...existing, ...partial };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<void> {
    this.products.delete(id);
  }

  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find((c) => c.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const category: Category = {
      id: crypto.randomUUID(),
      ...insertCategory,
    };
    this.categories.set(category.id, category);
    return category;
  }

  async deleteCategory(id: string): Promise<void> {
    this.categories.delete(id);
  }

  async getShowcaseSection(): Promise<ShowcaseSection | undefined> {
    return this.showcase;
  }

  async updateShowcaseSection(insertShowcase: InsertShowcaseSection): Promise<ShowcaseSection> {
    const showcase: ShowcaseSection = {
      id: this.showcase?.id || crypto.randomUUID(),
      title: "Handpicked for You",
      productIds: [],
      ...insertShowcase,
    };
    this.showcase = showcase;
    return showcase;
  }
}

export const storage = new MemStorage();
