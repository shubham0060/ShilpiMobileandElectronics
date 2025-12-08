import { Link, useLocation } from "wouter";
import { LayoutDashboard, Package, Star, FolderTree, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/image_1763234786633.png";
import { ThemeToggle } from "@/components/ThemeToggle";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/products", label: "Products", icon: Package },
    { href: "/admin/showcase", label: "Showcase", icon: Star },
    { href: "/admin/categories", label: "Categories", icon: FolderTree },
  ];

  const isActive = (href: string) => {
    if (href === "/admin/dashboard") return location === "/admin/dashboard";
    return location.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="flex h-16 items-center gap-4 px-6">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <img src={logoImage} alt="Shilpi Mobile & Electronics Pvt. Ltd." className="h-10 w-auto" />
            <div>
              <h1 className="font-heading font-semibold text-sm">Admin Panel</h1>
              <p className="text-xs text-muted-foreground">Shilpi Mobile & Electronics Pvt. Ltd.</p>
            </div>
          </Link>

          <nav className="ml-auto flex items-center gap-2">
            <Link href="/" target="_blank">
              <Button variant="ghost" size="sm" data-testid="button-view-site">
                View Site
              </Button>
            </Link>
            <ThemeToggle />
            <Link href="/admin/logout">
              <Button variant="ghost" size="sm" className="gap-2" data-testid="button-header-logout">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 flex-col border-r bg-background h-[calc(100vh-4rem)] sticky top-16">
          <nav className="flex-1 space-y-1 p-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive(item.href) ? "secondary" : "ghost"}
                    className="w-full justify-start gap-3"
                    data-testid={`nav-${item.label.toLowerCase()}`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}