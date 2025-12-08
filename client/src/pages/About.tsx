import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Clock, Instagram, Smartphone, Laptop, Tv, Refrigerator, Headphones, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function About() {
  const locations = [
    {
      id: "khanpur",
      name: "Khanpur",
      address: "426/1 Village Khanpur M.B Road, Delhi - 110062",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224352.21876476647!2d77.06889829726563!3d28.425874500000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdc8b1e0b1c9d%3A0x8e8e8e8e8e8e8e8e!2sShilpi%20Mobile%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
    },
    {
      id: "devli",
      name: "Devli",
      address: "Devli, Delhi",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.45876476647!2d77.06889829726563!3d28.465874500000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdc8b1e0b1c9d%3A0x8e8e8e8e8e8e8e8e!2sDevli%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
    },
    {
      id: "sangam-vihar",
      name: "Sangam Vihar",
      address: "Sangam Vihar, Delhi",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224340.87876476647!2d77.06889829726563!3d28.485874500000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdc8b1e0b1c9d%3A0x8e8e8e8e8e8e8e8e!2sSangam%20Vihar%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
    },
    {
      id: "pulphladpur",
      name: "Pulphladpur",
      address: "Pulphladpur, Delhi",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224338.21876476647!2d77.06889829726563!3d28.495874500000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdc8b1e0b1c9d%3A0x8e8e8e8e8e8e8e8e!2sPulphladpur%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
    },
    {
      id: "molarband",
      name: "Molarband (Badarpur)",
      address: "Molarband, Badarpur, Delhi",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224335.54876476647!2d77.06889829726563!3d28.505874500000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdc8b1e0b1c9d%3A0x8e8e8e8e8e8e8e8e!2sMolarband%2C%20Badarpur%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
    },
    {
      id: "jaitpur",
      name: "Jaitpur (Love Kush Chowk)",
      address: "Jaitpur, Love Kush Chowk, Delhi",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.2!2d77.29!3d28.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMxJzEyLjAiTiA3N8KwMTcnMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
    },
    {
      id: "khadar",
      name: "Khadar (Samosa Chowk)",
      address: "Khadar, Samosa Chowk, Delhi",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.5!2d77.31!3d28.50!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMwJzAwLjAiTiA3N8KwMTgnMzYuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
    }
  ];

  const [selectedLocation, setSelectedLocation] = useState(locations[0]);

  const productCategories = [
    { icon: Smartphone, name: "Mobile Phones", description: "Latest smartphones from top brands" },
    { icon: Laptop, name: "Laptops", description: "Powerful laptops for work & play" },
    { icon: Tv, name: "Televisions", description: "Smart TVs with stunning displays" },
    { icon: Refrigerator, name: "Refrigerators", description: "Energy-efficient cooling solutions" },
    { icon: Headphones, name: "Accessories", description: "Chargers, cases, earphones & more" },
    { icon: Home, name: "Home Appliances", description: "Quality appliances for your home" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <div className="border-b bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="font-heading text-4xl md:text-5xl font-semibold mb-4" data-testid="text-about-title">
              About Shilpi Mobile & Electronics Pvt. Ltd.
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Your trusted partner in electronics since 1980
            </p>
          </div>
        </div>

        {/* Brand Story */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="font-heading text-3xl font-semibold mb-6">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Since 1980, Shilpi Mobile & Electronics Pvt. Ltd. has been providing trusted electronics and exceptional service to our community and beyond. For over four decades, we've built our reputation on quality products, reliable warranties, and customer satisfaction.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                What started as a small electronics shop has grown into a comprehensive destination for all your technology needs. From the latest smartphones and laptops to televisions and home appliances, we offer a carefully curated selection of products from authorized brands.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our commitment remains unchanged: to provide our customers with genuine products, expert guidance, and after-sales support that you can trust.
              </p>
            </div>
          </div>
        </section>

        {/* What We Sell */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4">What We Offer</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                A comprehensive range of electronics for every need
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {productCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <Card key={index} className="p-6 hover-elevate transition-all">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold mb-1">{category.name}</h3>
                        <p className="text-sm text-muted-foreground">{category.description}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact & Location */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4">Visit Our Store</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Come see our products in person and get expert advice from our team
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <Card className="p-8">
                <h3 className="font-heading text-xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  {/* Location Selector */}
                  <div>
                    <h4 className="font-semibold mb-3">Select Location</h4>
                    <Select
                      value={selectedLocation.id}
                      onValueChange={(value) => {
                        const location = locations.find(loc => loc.id === value);
                        if (location) setSelectedLocation(location);
                      }}
                    >
                      <SelectTrigger className="w-full" data-testid="select-location">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((location) => (
                          <SelectItem key={location.id} value={location.id}>
                            {location.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Address</h4>
                      <p className="text-sm text-muted-foreground" data-testid="text-address">
                        {selectedLocation.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Phone</h4>
                      <div className="flex flex-col gap-1">
                        <a href="tel:+919910326330" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-phone">
                          +91 9910326330
                        </a>
                        <a href="tel:+918800794709" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                          +91 8800794709
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Hours</h4>
                      <p className="text-sm text-muted-foreground" data-testid="text-hours">
                        Open Daily<br />
                        10:00 AM - 9:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Instagram className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Instagram</h4>
                      <a
                        href="https://instagram.com/shilpi_mobile"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        data-testid="link-about-instagram"
                      >
                        @shilpi_mobile
                      </a>
                    </div>
                  </div>

                  <div className="pt-4">
                    <a href="tel:+919910326330">
                      <Button size="lg" className="w-full gap-2" data-testid="button-about-call">
                        <Phone className="h-5 w-5" />
                        Call Us Now
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>

              {/* Google Maps */}
              <Card className="p-2 overflow-hidden">
                <div className="aspect-square md:aspect-auto md:h-full min-h-[400px] rounded-lg overflow-hidden">
                  <iframe
                    key={selectedLocation.id}
                    src={selectedLocation.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Shilpi Mobile & Electronics Pvt. Ltd. - ${selectedLocation.name}`}
                    data-testid="iframe-map"
                  />
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
