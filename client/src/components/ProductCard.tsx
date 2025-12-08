import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Star } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const price = parseFloat(product.price);
  const salePrice = product.salePrice ? parseFloat(product.salePrice) : null;
  const discount = salePrice && product.onSale ? Math.round(((price - salePrice) / price) * 100) : 0;

  return (
    <Card
      className="group overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer"
      onClick={() => onQuickView(product)}
      data-testid={`card-product-${product.id}`}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0] || "/placeholder.png"}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.featured && (
            <Badge variant="default" className="gap-1 shadow-lg" data-testid={`badge-featured-${product.id}`}>
              <Star className="h-3 w-3 fill-current" />
              <span>Featured</span>
            </Badge>
          )}
          {product.onSale && discount > 0 && (
            <Badge variant="destructive" className="shadow-lg" data-testid={`badge-sale-${product.id}`}>
              {discount}% OFF
            </Badge>
          )}
        </div>

        {/* Sale End Date */}
        {product.onSale && product.saleEndDate && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary" className="shadow-lg text-xs font-semibold bg-yellow-500 text-black hover:bg-yellow-600">
              Sale ends: {new Date(product.saleEndDate).toLocaleDateString('en-IN', { 
                day: 'numeric', 
                month: 'short',
                year: 'numeric'
              })}
            </Badge>
          </div>
        )}

        {/* Quick View Button */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button
            variant="secondary"
            size="sm"
            className="gap-2 shadow-lg"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            data-testid={`button-quickview-${product.id}`}
          >
            <Eye className="h-4 w-4" />
            <span>Quick View</span>
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-base line-clamp-2 min-h-[3rem]" data-testid={`text-name-${product.id}`}>
          {product.name}
        </h3>
        
        <div className="flex items-baseline gap-2">
          {product.onSale && salePrice ? (
            <>
              <span className="font-display text-xl font-bold text-destructive" data-testid={`text-saleprice-${product.id}`}>
                ₹{salePrice.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-muted-foreground line-through" data-testid={`text-originalprice-${product.id}`}>
                ₹{price.toLocaleString('en-IN')}
              </span>
            </>
          ) : (
            <span className="font-display text-xl font-bold" data-testid={`text-price-${product.id}`}>
              ₹{price.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {product.stock !== null && product.stock !== undefined && (
          <p className="text-xs text-muted-foreground" data-testid={`text-stock-${product.id}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
        )}
      </div>
    </Card>
  );
}
