import { Instagram } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-lg font-semibold mb-2">Shilpi Mobile & Electronics Pvt. Ltd.</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Trusted Since 1980
            </p>
            <p className="text-sm text-muted-foreground">
              Your reliable source for mobiles, accessories, laptops, TVs & home appliances.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="font-heading text-base font-semibold mb-4">Pages</h4>
            <div className="space-y-2">
              <Link href="/">
                <a className="text-sm text-muted-foreground hover:text-foreground transition-colors block">
                  Home
                </a>
              </Link>
              <Link href="/products">
                <a className="text-sm text-muted-foreground hover:text-foreground transition-colors block">
                  Products
                </a>
              </Link>
              <Link href="/about">
                <a className="text-sm text-muted-foreground hover:text-foreground transition-colors block">
                  About Us
                </a>
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading text-base font-semibold mb-4">Follow Us</h4>
            <a
              href="https://instagram.com/shilpi_mobile"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate active-elevate-2 rounded-md px-3 py-2"
              data-testid="link-footer-instagram"
            >
              <Instagram className="h-5 w-5" />
              <span>@shilpi_mobile</span>
            </a>
            <p className="text-sm text-muted-foreground mt-4">
              Follow us for latest updates, offers & new arrivals!
            </p>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Shilpi Mobile & Electronics Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
