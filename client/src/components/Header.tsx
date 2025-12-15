import { Link, useLocation } from "wouter";
import { Phone, Instagram, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CallUsModal } from "@/components/CallUsModal";
import logoImage from "@assets/image_1763234786633.png";
import { useState } from "react";

export function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isCallUsOpen, setIsCallUsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo and Shop Name */}
          <Link href="/" className="flex items-center gap-3 hover-elevate active-elevate-2 rounded-md px-2 py-1 -mx-2">
            <img src={logoImage} alt="Shilpi Mobile & Electronics Pvt. Ltd." className="h-12 w-auto" />
            <div className="hidden sm:block">
              <h1 className="font-heading text-lg font-semibold leading-tight">Shilpi Mobile & Electronics Pvt. Ltd.</h1>
              <p className="text-xs text-muted-foreground">Since 1980</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={isActive(link.href) ? "secondary" : "ghost"}
                  className="font-medium"
                  data-testid={`link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Contact Info & Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Phone */}
            <button onClick={() => setIsCallUsOpen(true)} className="hidden lg:flex">
              <Button variant="ghost" size="sm" className="gap-2" data-testid="button-call">
                <Phone className="h-4 w-4" />
                <span className="font-display font-semibold">Call Us</span>
              </Button>
            </button>

            {/* Instagram */}
            <a href="https://instagram.com/shilpi_mobile" target="_blank" rel="noopener noreferrer" className="hidden sm:flex">
              <Button variant="ghost" size="icon" data-testid="button-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
            </a>

            {/* Theme Toggle */}
            <div className="hidden sm:flex">
              <ThemeToggle />
            </div>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" data-testid="button-menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-6 mt-8">
                  <div className="flex items-center gap-3">
                    <img src={logoImage} alt="Shilpi Mobile & Electronics Pvt. Ltd." className="h-12 w-auto" />
                    <div>
                      <h2 className="font-heading font-semibold">Shilpi Mobile & Electronics Pvt. Ltd.</h2>
                      <p className="text-sm text-muted-foreground">Since 1980</p>
                    </div>
                  </div>

                  <nav className="flex flex-col gap-2">
                    {navLinks.map((link) => (
                      <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                        <Button
                          variant={isActive(link.href) ? "secondary" : "ghost"}
                          className="w-full justify-start font-medium text-base"
                          data-testid={`link-mobile-${link.label.toLowerCase()}`}
                        >
                          {link.label}
                        </Button>
                      </Link>
                    ))}
                  </nav>

                  <div className="border-t pt-6 space-y-3">
                    <button onClick={() => { setIsOpen(false); setIsCallUsOpen(true); }} className="w-full">
                      <Button variant="outline" className="w-full gap-2" data-testid="button-mobile-call">
                        <Phone className="h-4 w-4" />
                        <span>Call Us</span>
                      </Button>
                    </button>
                    <a href="https://instagram.com/shilpi_mobile" target="_blank" rel="noopener noreferrer" className="block">
                      <Button variant="outline" className="w-full gap-2" data-testid="button-mobile-instagram">
                        <Instagram className="h-4 w-4" />
                        <span>Follow on Instagram</span>
                      </Button>
                    </a>
                    <div className="flex justify-center pt-3">
                      <ThemeToggle />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <CallUsModal isOpen={isCallUsOpen} onClose={() => setIsCallUsOpen(false)} />
      </div>
    </header>
  );
}
