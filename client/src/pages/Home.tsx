import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Shield, CreditCard, ChevronRight, Star } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Electronics_product_showcase_hero_10ce9403.png";
import { useQuery } from "@tanstack/react-query";
import type { Product, Category } from "@shared/schema";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const categories = [
  { name: "Mobile Phones", slug: "mobile-phones" },
  { name: "Accessories", slug: "accessories" },
  { name: "Laptops", slug: "laptops" },
  { name: "TVs", slug: "tvs" },
  { name: "Refrigerators", slug: "refrigerators" },
];

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewCategory, setQuickViewCategory] = useState<Category | undefined>();

  const { data: featuredProducts, isLoading: loadingFeatured } = useQuery<Product[]>({
    queryKey: ["/api/products", { featured: true }],
  });

  const { data: allCategories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
    const category = allCategories?.find(c => c.id === product.categoryId);
    setQuickViewCategory(category);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Electronics showcase"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
          </div>

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white py-24">
            <Badge variant="secondary" className="mb-6 bg-white/10 backdrop-blur-sm text-white border-white/20" data-testid="badge-hero-since">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Trusted Since 1980
            </Badge>
            
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mb-4" data-testid="text-hero-title">
              Shilpi Mobile & Electronics Pvt. Ltd. — Electronics You Can Trust
            </h1>
            
            <p className="font-heading text-lg sm:text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
              Since 1980 — Mobiles, accessories, laptops, TVs & home appliances
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/products">
                <Button size="lg" className="gap-2 text-base px-8" data-testid="button-hero-products">
                  See Products
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="gap-2 text-base px-8 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20" data-testid="button-hero-visit">
                  Visit Store
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Highlights Strip */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center hover-elevate transition-all">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">Location & Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Main Store: Khanpur<br/>
                  10:30 AM - 9:30 PM<br/>
                  <span className="text-xs">Visit us for other locations</span>
                </p>
              </Card>

              <Card className="p-6 text-center hover-elevate transition-all">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">Warranty & Service</h3>
                <p className="text-sm text-muted-foreground">
                  Authorized products & reliable service
                </p>
              </Card>

              <Card className="p-6 text-center hover-elevate transition-all">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <CreditCard className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">Easy Payment Options</h3>
                <p className="text-sm text-muted-foreground">
                  Cash & EMI Available
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4" data-testid="text-featured-title">
                Featured Products
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Handpicked products just for you
              </p>
            </div>

            {loadingFeatured ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="aspect-square w-full" />
                    <div className="p-4 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : featuredProducts && featuredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {featuredProducts.slice(0, 4).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={handleQuickView}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No featured products available at the moment.</p>
              </div>
            )}

            <div className="text-center mt-12">
              <Link href="/products">
                <Button size="lg" variant="outline" className="gap-2" data-testid="button-view-all">
                  View All Products
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Preview */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4">
                Shop by Category
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore our wide range of electronics
              </p>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <Link key={category.slug} href={`/products?category=${category.slug}`}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="hover-elevate active-elevate-2 font-medium"
                    data-testid={`button-category-${category.slug}`}
                  >
                    {category.name}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold mb-4">
              Explore Our Full Catalogue of Mobiles & Electronics
            </h2>
            <p className="text-lg mb-8 opacity-90">
              From the latest smartphones to home appliances — find everything you need
            </p>
            <Link href="/products">
              <Button size="lg" variant="secondary" className="gap-2 text-base px-8" data-testid="button-cta-products">
                See Products
                <ChevronRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        category={quickViewCategory}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
