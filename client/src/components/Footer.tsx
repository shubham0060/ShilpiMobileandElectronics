import { MapPin, Phone, Clock, Instagram } from "lucide-react";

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

          {/* Contact */}
          <div>
            <h4 className="font-heading text-base font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex gap-3 text-sm">
                <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <p className="text-muted-foreground">
                  426/1 Village Khanpur M.B Road<br />
                  Delhi - 110062
                </p>
              </div>
              <div className="flex gap-3 text-sm">
                <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+919910326330" className="text-muted-foreground hover:text-foreground transition-colors">
                    +91 9910326330
                  </a>
                  <a href="tel:+918800794709" className="text-muted-foreground hover:text-foreground transition-colors">
                    +91 8800794709
                  </a>
                </div>
              </div>
              <div className="flex gap-3 text-sm">
                <Clock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <p className="text-muted-foreground">
                  Open Daily: 10:00 AM - 9:00 PM
                </p>
              </div>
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
