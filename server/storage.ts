import { type User, type InsertUser, type Product, type InsertProduct, type Category, type InsertCategory, type ShowcaseSection, type InsertShowcaseSection } from "@shared/schema";
import { supabase } from "./supabase";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  getAllCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  deleteCategory(id: string): Promise<void>;

  getShowcaseSection(): Promise<ShowcaseSection | undefined>;
  updateShowcaseSection(showcase: InsertShowcaseSection): Promise<ShowcaseSection>;
}

export class SupabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error || !data) return undefined;
    return data as User;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single();
    
    if (error || !data) return undefined;
    return data as User;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .insert(insertUser)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create user: ${error.message}`);
    return data as User;
  }

  async getAllProducts(): Promise<Product[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*');
    
    if (error) throw new Error(`Failed to fetch products: ${error.message}`);
    return (data || []).map(this.mapProduct);
  }

  async getProductById(id: string): Promise<Product | undefined> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error || !data) return undefined;
    return this.mapProduct(data);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const dbProduct = {
      name: product.name,
      description: product.description,
      price: product.price,
      sale_price: product.salePrice || null,
      on_sale: product.onSale || false,
      sale_start_date: product.saleStartDate || null,
      sale_end_date: product.saleEndDate || null,
      featured: product.featured || false,
      category_id: product.categoryId,
      images: product.images || [],
      stock: product.stock || 0,
      sku: product.sku || null,
    };

    const { data, error } = await supabase
      .from('products')
      .insert(dbProduct)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create product: ${error.message}`);
    return this.mapProduct(data);
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product> {
    const dbProduct: Record<string, unknown> = {};
    if (product.name !== undefined) dbProduct.name = product.name;
    if (product.description !== undefined) dbProduct.description = product.description;
    if (product.price !== undefined) dbProduct.price = product.price;
    if (product.salePrice !== undefined) dbProduct.sale_price = product.salePrice || null;
    if (product.onSale !== undefined) dbProduct.on_sale = product.onSale;
    if (product.saleStartDate !== undefined) dbProduct.sale_start_date = product.saleStartDate || null;
    if (product.saleEndDate !== undefined) dbProduct.sale_end_date = product.saleEndDate || null;
    if (product.featured !== undefined) dbProduct.featured = product.featured;
    if (product.categoryId !== undefined) dbProduct.category_id = product.categoryId;
    if (product.images !== undefined) dbProduct.images = product.images;
    if (product.stock !== undefined) dbProduct.stock = product.stock;
    if (product.sku !== undefined) dbProduct.sku = product.sku;

    const { data, error } = await supabase
      .from('products')
      .update(dbProduct)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to update product: ${error.message}`);
    return this.mapProduct(data);
  }

  async deleteProduct(id: string): Promise<void> {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    
    if (error) throw new Error(`Failed to delete product: ${error.message}`);
  }

  async getAllCategories(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*');
    
    if (error) throw new Error(`Failed to fetch categories: ${error.message}`);
    return (data || []) as Category[];
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error || !data) return undefined;
    return data as Category;
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .single();
    
    if (error || !data) return undefined;
    return data as Category;
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const { data, error } = await supabase
      .from('categories')
      .insert(category)
      .select()
      .single();
    
    if (error) throw new Error(`Failed to create category: ${error.message}`);
    return data as Category;
  }

  async deleteCategory(id: string): Promise<void> {
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id);
    
    if (error) throw new Error(`Failed to delete category: ${error.message}`);
  }

  async getShowcaseSection(): Promise<ShowcaseSection | undefined> {
    const { data, error } = await supabase
      .from('showcase_section')
      .select('*')
      .limit(1)
      .maybeSingle();
    
    if (error || !data) return undefined;
    return this.mapShowcase(data);
  }

  async updateShowcaseSection(showcase: InsertShowcaseSection): Promise<ShowcaseSection> {
    const existing = await this.getShowcaseSection();
    
    const dbShowcase = {
      title: showcase.title || "Handpicked for You",
      product_ids: showcase.productIds || [],
    };

    if (existing) {
      const { data, error } = await supabase
        .from('showcase_section')
        .update(dbShowcase)
        .eq('id', existing.id)
        .select()
        .single();
      
      if (error) throw new Error(`Failed to update showcase: ${error.message}`);
      return this.mapShowcase(data);
    } else {
      const { data, error } = await supabase
        .from('showcase_section')
        .insert(dbShowcase)
        .select()
        .single();
      
      if (error) throw new Error(`Failed to create showcase: ${error.message}`);
      return this.mapShowcase(data);
    }
  }

  private mapProduct(data: Record<string, unknown>): Product {
    return {
      id: data.id as string,
      name: data.name as string,
      description: data.description as string,
      price: data.price as string,
      salePrice: data.sale_price ? String(data.sale_price) : null,
      onSale: Boolean(data.on_sale),
      saleStartDate: data.sale_start_date as string | null,
      saleEndDate: data.sale_end_date as string | null,
      featured: Boolean(data.featured),
      categoryId: data.category_id as string,
      images: (data.images as string[]) || [],
      stock: data.stock != null ? Number(data.stock) : 0,
      sku: data.sku as string | null,
    };
  }

  private mapShowcase(data: Record<string, unknown>): ShowcaseSection {
    return {
      id: data.id as string,
      title: data.title as string,
      productIds: (data.product_ids as string[]) || [],
    };
  }
}

export const storage = new SupabaseStorage();
