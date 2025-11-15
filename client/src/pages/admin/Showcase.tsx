import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Product, ShowcaseSection, Category } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Star, X, Plus } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminShowcase() {
  const { toast } = useToast();
  const [title, setTitle] = useState("Handpicked for You");
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: showcase, isLoading } = useQuery<ShowcaseSection>({
    queryKey: ["/api/showcase"],
  });

  useEffect(() => {
    if (showcase) {
      setTitle(showcase.title);
      setSelectedProductIds(showcase.productIds);
    }
  }, [showcase]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("PUT", "/api/showcase", {
        title,
        productIds: selectedProductIds,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/showcase"] });
      toast({
        title: "Showcase updated",
        description: "The showcase section has been updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const toggleProduct = (productId: string) => {
    if (selectedProductIds.includes(productId)) {
      setSelectedProductIds(selectedProductIds.filter(id => id !== productId));
    } else {
      setSelectedProductIds([...selectedProductIds, productId]);
    }
  };

  const getCategoryName = (categoryId: string) => {
    return categories?.find(c => c.id === categoryId)?.name || "Unknown";
  };

  const selectedProducts = products?.filter(p => selectedProductIds.includes(p.id)) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold" data-testid="text-showcase-title">Showcase Section</h1>
        <p className="text-muted-foreground mt-1">
          Customize the featured section on the products page
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Configuration */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-heading text-lg font-semibold mb-4">Section Settings</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Section Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Handpicked for You"
                  className="mt-2"
                  data-testid="input-showcase-title"
                />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  {selectedProductIds.length} product{selectedProductIds.length !== 1 ? 's' : ''} selected
                </p>
              </div>

              <Button
                onClick={() => saveMutation.mutate()}
                disabled={saveMutation.isPending}
                className="w-full"
                data-testid="button-save-showcase"
              >
                {saveMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </Card>

          {/* Selected Products */}
          <Card className="p-6">
            <h3 className="font-heading text-lg font-semibold mb-4">Selected Products</h3>
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-16 w-16 rounded" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : selectedProducts.length > 0 ? (
              <div className="space-y-3">
                {selectedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-3 rounded-lg border hover-elevate"
                    data-testid={`selected-product-${product.id}`}
                  >
                    <img
                      src={product.images[0] || "/placeholder.png"}
                      alt={product.name}
                      className="h-16 w-16 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{product.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {getCategoryName(product.categoryId)}
                        </Badge>
                        {product.featured && (
                          <Badge variant="default" className="text-xs">
                            <Star className="h-3 w-3 mr-1 fill-current" />
                            Featured
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleProduct(product.id)}
                      data-testid={`button-remove-${product.id}`}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Plus className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  No products selected. Select products from the list to add them to the showcase.
                </p>
              </div>
            )}
          </Card>
        </div>

        {/* Available Products */}
        <Card className="p-6">
          <h3 className="font-heading text-lg font-semibold mb-4">Available Products</h3>
          <div className="space-y-3 max-h-[700px] overflow-y-auto">
            {products?.map((product) => {
              const isSelected = selectedProductIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected ? 'border-primary bg-primary/5' : 'hover-elevate'
                  }`}
                  onClick={() => toggleProduct(product.id)}
                  data-testid={`product-option-${product.id}`}
                >
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => toggleProduct(product.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <img
                    src={product.images[0] || "/placeholder.png"}
                    alt={product.name}
                    className="h-16 w-16 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{product.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {getCategoryName(product.categoryId)}
                      </Badge>
                      {product.featured && (
                        <Badge variant="default" className="text-xs">
                          <Star className="h-3 w-3 mr-1 fill-current" />
                          Featured
                        </Badge>
                      )}
                      {product.onSale && (
                        <Badge variant="destructive" className="text-xs">Sale</Badge>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
