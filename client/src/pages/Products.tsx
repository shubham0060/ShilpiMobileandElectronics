import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Product, Category, ShowcaseSection } from "@shared/schema";
import { useState, useMemo, useEffect } from "react";
import { useLocation } from "wouter";

type SortOption = "price-low" | "price-high" | "featured" | "newest";

export default function Products() {
  const [, setLocation] = useLocation();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewCategory, setQuickViewCategory] = useState<Category | undefined>();
  
  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [localPriceRange, setLocalPriceRange] = useState([0, 200000]); // For smooth slider dragging
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [showSaleOnly, setShowSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Debounce price range updates
  useEffect(() => {
    const timer = setTimeout(() => {
      setPriceRange(localPriceRange);
    }, 300);
    return () => clearTimeout(timer);
  }, [localPriceRange]);

  // Get URL params
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get("category");

  const { data: products, isLoading: loadingProducts } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: showcase } = useQuery<ShowcaseSection>({
    queryKey: ["/api/showcase"],
  });

  // Initialize category filter from URL
  useMemo(() => {
    if (categoryParam && categories) {
      const category = categories.find(c => c.slug === categoryParam);
      if (category && !selectedCategories.includes(category.id)) {
        setSelectedCategories([category.id]);
      }
    }
  }, [categoryParam, categories]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let filtered = products.filter((product) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDescription = product.description?.toLowerCase().includes(query);
        const matchesSku = product.sku?.toLowerCase().includes(query);
        if (!matchesName && !matchesDescription && !matchesSku) {
          return false;
        }
      }

      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.categoryId)) {
        return false;
      }

      // Price filter
      const price = product.onSale && product.salePrice
        ? parseFloat(product.salePrice)
        : parseFloat(product.price);
      if (price < priceRange[0] || price > priceRange[1]) {
        return false;
      }

      // Featured filter
      if (showFeaturedOnly && !product.featured) {
        return false;
      }

      // Sale filter
      if (showSaleOnly && !product.onSale) {
        return false;
      }

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      const priceA = a.onSale && a.salePrice ? parseFloat(a.salePrice) : parseFloat(a.price);
      const priceB = b.onSale && b.salePrice ? parseFloat(b.salePrice) : parseFloat(b.price);

      switch (sortBy) {
        case "price-low":
          return priceA - priceB;
        case "price-high":
          return priceB - priceA;
        case "featured":
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        case "newest":
          return 0; // Would need createdAt field
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, searchQuery, selectedCategories, priceRange, showFeaturedOnly, showSaleOnly, sortBy]);

  // Showcase products
  const showcaseProducts = useMemo(() => {
    if (!products || !showcase || !showcase.productIds.length) return [];
    return showcase.productIds
      .map(id => products.find(p => p.id === id))
      .filter((p): p is Product => p !== undefined);
  }, [products, showcase]);

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
    const category = categories?.find(c => c.id === product.categoryId);
    setQuickViewCategory(category);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setPriceRange([0, 200000]);
    setLocalPriceRange([0, 200000]);
    setShowFeaturedOnly(false);
    setShowSaleOnly(false);
    setLocation("/products");
  };

  const hasActiveFilters = searchQuery !== "" || selectedCategories.length > 0 || showFeaturedOnly || showSaleOnly || priceRange[0] > 0 || priceRange[1] < 200000;

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <Label className="text-base font-semibold mb-3 block">Categories</Label>
        <div className="space-y-2">
          {categories?.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category.id}`}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedCategories([...selectedCategories, category.id]);
                  } else {
                    setSelectedCategories(selectedCategories.filter(id => id !== category.id));
                  }
                }}
                data-testid={`checkbox-category-${category.slug}`}
              />
              <label
                htmlFor={`category-${category.id}`}
                className="text-sm cursor-pointer"
              >
                {category.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-base font-semibold mb-3 block">
          Price Range: ₹{localPriceRange[0].toLocaleString()} - ₹{localPriceRange[1].toLocaleString()}
        </Label>
        <Slider
          min={0}
          max={200000}
          step={100}
          value={localPriceRange}
          onValueChange={setLocalPriceRange}
          className="mt-2"
          data-testid="slider-price"
        />
      </div>

      {/* Quick Filters */}
      <div>
        <Label className="text-base font-semibold mb-3 block">Quick Filters</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="featured"
              checked={showFeaturedOnly}
              onCheckedChange={(checked) => setShowFeaturedOnly(checked as boolean)}
              data-testid="checkbox-featured"
            />
            <label htmlFor="featured" className="text-sm cursor-pointer">
              Featured only
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="sale"
              checked={showSaleOnly}
              onCheckedChange={(checked) => setShowSaleOnly(checked as boolean)}
              data-testid="checkbox-sale"
            />
            <label htmlFor="sale" className="text-sm cursor-pointer">
              On sale only
            </label>
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          className="w-full gap-2"
          onClick={clearFilters}
          data-testid="button-clear-filters"
        >
          <X className="h-4 w-4" />
          Clear Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <div className="border-b bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="font-heading text-3xl md:text-4xl font-semibold" data-testid="text-page-title">
              Our Products
            </h1>
            <p className="text-muted-foreground mt-2">
              Browse our complete collection of electronics
            </p>
          </div>
        </div>

        {/* Showcase Section */}
        {showcaseProducts.length > 0 && (
          <section className="py-16 bg-accent/20 border-b">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl md:text-3xl font-semibold mb-8 text-center" data-testid="text-showcase-title">
                {showcase?.title || "Handpicked for You"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {showcaseProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={handleQuickView}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Products Grid with Filters */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex gap-8">
            {/* Desktop Filters Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <Card className="p-6 sticky top-24">
                {/* Search Bar */}
                <div className="mb-6">
                  <Label className="text-base font-semibold mb-3 block">Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                      data-testid="input-search"
                    />
                  </div>
                </div>

                <h3 className="font-heading text-lg font-semibold mb-4">Filters</h3>
                <FilterPanel />
              </Card>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Mobile Filters & Sort */}
              <div className="flex items-center justify-between mb-6 gap-4">
                {/* Mobile Filters Button */}
                <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
                  <SheetTrigger asChild className="lg:hidden">
                    <Button variant="outline" className="gap-2" data-testid="button-mobile-filters">
                      <SlidersHorizontal className="h-4 w-4" />
                      Filters
                      {hasActiveFilters && (
                        <span className="ml-1 h-2 w-2 rounded-full bg-primary" />
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-[300px] sm:w-[400px] overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle className="font-heading">Search & Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6 space-y-6">
                      {/* Mobile Search Bar */}
                      <div>
                        <Label className="text-base font-semibold mb-3 block">Search</Label>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                            data-testid="input-search-mobile"
                          />
                        </div>
                      </div>
                      <FilterPanel />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 flex-1 justify-end">
                  <Label htmlFor="sort" className="text-sm whitespace-nowrap">Sort by:</Label>
                  <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                    <SelectTrigger id="sort" className="w-[180px]" data-testid="select-sort">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured First</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="newest">Newest First</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Products Grid */}
              {loadingProducts ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="aspect-square w-full" />
                      <div className="p-4 space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    </Card>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onQuickView={handleQuickView}
                      />
                    ))}
                  </div>
                  <div className="mt-8 text-center text-sm text-muted-foreground">
                    Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground mb-4">No products found matching your filters.</p>
                  <Button variant="outline" onClick={clearFilters} data-testid="button-no-results-clear">
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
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
