import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Star, Package, Hash } from "lucide-react";
import { CallUsModal } from "@/components/CallUsModal";
import type { Product, Category } from "@shared/schema";
import { useState } from "react";

interface QuickViewModalProps {
  product: Product | null;
  category?: Category;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, category, isOpen, onClose }: QuickViewModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isCallUsOpen, setIsCallUsOpen] = useState(false);

  if (!product) return null;

  const price = parseFloat(product.price);
  const salePrice = product.salePrice ? parseFloat(product.salePrice) : null;
  const discount = salePrice && product.onSale ? Math.round(((price - salePrice) / price) * 100) : 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="modal-quickview">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{product.name}</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-8 mt-4">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
              <img
                src={product.images[selectedImage] || "/placeholder.png"}
                alt={product.name}
                className="h-full w-full object-cover"
                data-testid="img-main"
              />
              
              {/* Badges on Image */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                {product.featured && (
                  <Badge variant="default" className="gap-1 shadow-lg">
                    <Star className="h-3 w-3 fill-current" />
                    <span>Featured</span>
                  </Badge>
                )}
                {product.onSale && discount > 0 && (
                  <Badge variant="destructive" className="shadow-lg">
                    {discount}% OFF
                  </Badge>
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all hover-elevate ${
                      selectedImage === index ? "border-primary" : "border-transparent"
                    }`}
                    data-testid={`button-thumbnail-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Price */}
            <div>
              {product.onSale && salePrice ? (
                <div className="space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-3xl font-bold text-destructive" data-testid="text-modal-saleprice">
                      ₹{salePrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-lg text-muted-foreground line-through" data-testid="text-modal-originalprice">
                      ₹{price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-sm text-destructive font-semibold">
                    Save ₹{(price - salePrice).toLocaleString('en-IN')} ({discount}% off)
                  </p>
                  {product.saleEndDate && (
                    <div className="flex items-center gap-2 text-sm">
                      <Badge variant="secondary" className="bg-yellow-500 text-black hover:bg-yellow-600">
                        Sale ends: {new Date(product.saleEndDate).toLocaleDateString('en-IN', { 
                          day: 'numeric', 
                          month: 'short',
                          year: 'numeric'
                        })}
                      </Badge>
                    </div>
                  )}
                  {product.saleStartDate && (
                    <p className="text-xs text-muted-foreground">
                      Sale started: {new Date(product.saleStartDate).toLocaleDateString('en-IN', { 
                        day: 'numeric', 
                        month: 'short',
                        year: 'numeric'
                      })}
                    </p>
                  )}
                </div>
              ) : (
                <span className="font-display text-3xl font-bold" data-testid="text-modal-price">
                  ₹{price.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {/* Meta Information */}
            <div className="space-y-3 text-sm">
              {product.stock !== null && product.stock !== undefined && (
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className={product.stock > 0 ? "text-foreground" : "text-destructive"} data-testid="text-modal-stock">
                    {product.stock > 0 ? `${product.stock} units in stock` : 'Out of stock'}
                  </span>
                </div>
              )}

              {product.sku && (
                <div className="flex items-center gap-2">
                  <Hash className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">SKU: </span>
                  <span data-testid="text-modal-sku">{product.sku}</span>
                </div>
              )}

              {category && (
                <div>
                  <Badge variant="secondary" data-testid="badge-modal-category">{category.name}</Badge>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h4 className="font-semibold mb-2">Description</h4>
              <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-modal-description">
                {product.description}
              </p>
            </div>

            {/* CTA */}
            <div className="pt-4 space-y-3">
              <Button size="lg" className="w-full gap-2" onClick={() => setIsCallUsOpen(true)} data-testid="button-modal-call">
                <Phone className="h-5 w-5" />
                <span>Call to Buy</span>
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Visit our store or call us to purchase this product
              </p>
            </div>
          </div>
        </div>

        <CallUsModal isOpen={isCallUsOpen} onClose={() => setIsCallUsOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
