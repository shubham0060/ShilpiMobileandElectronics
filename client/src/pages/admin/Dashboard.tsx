import { Card } from "@/components/ui/card";
import { Package, Star, Tag, Settings, LogOut, Activity } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminDashboard() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: metricsData, isLoading: isMetricsLoading } = useQuery<{ apiRequestCount: number }>({
    queryKey: ["/api/metrics"],
    refetchInterval: 5000,
  });

  const stats = {
    total: products?.length || 0,
    featured: products?.filter(p => p.featured).length || 0,
    onSale: products?.filter(p => p.onSale).length || 0,
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome to the admin panel</p>
        </div>
        <Link href="/admin/logout">
          <Button variant="outline" className="gap-2" data-testid="button-logout">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isLoading ? (
          <>
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="p-6">
                <Skeleton className="h-12 w-12 rounded-lg mb-4" />
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-4 w-24" />
              </Card>
            ))}
          </>
        ) : (
          <>
            <Card className="p-6 hover-elevate transition-all">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Package className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-display text-4xl font-bold" data-testid="text-total-products">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Products</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover-elevate transition-all">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-display text-4xl font-bold" data-testid="text-featured-products">{stats.featured}</p>
                  <p className="text-sm text-muted-foreground">Featured Products</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover-elevate transition-all">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <Tag className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <p className="font-display text-4xl font-bold" data-testid="text-sale-products">{stats.onSale}</p>
                  <p className="text-sm text-muted-foreground">On Sale</p>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>

      {/* API Metrics */}
      <div>
        <h2 className="font-heading text-xl font-semibold mb-4">API Metrics</h2>
        {isMetricsLoading ? (
          <Card className="p-6">
            <Skeleton className="h-12 w-12 rounded-lg mb-4" />
            <Skeleton className="h-8 w-24 mb-2" />
            <Skeleton className="h-4 w-40" />
          </Card>
        ) : (
          <Card className="p-6 hover-elevate transition-all max-w-xs">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="font-display text-4xl font-bold" data-testid="text-api-request-count">
                  {metricsData?.apiRequestCount ?? 0}
                </p>
                <p className="text-sm text-muted-foreground">API Requests Handled</p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-heading text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/admin/products">
            <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all">
              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-semibold">Manage Products</h3>
                  <p className="text-sm text-muted-foreground">Add, edit, or delete products</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/admin/showcase">
            <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all">
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-semibold">Showcase Section</h3>
                  <p className="text-sm text-muted-foreground">Customize featured section</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/admin/categories">
            <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all">
              <div className="flex items-center gap-3">
                <Settings className="h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-semibold">Categories</h3>
                  <p className="text-sm text-muted-foreground">Manage product categories</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
