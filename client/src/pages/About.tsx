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
      phone: "9818712223",
      address: "38/4 Pilli Khothi, PNB Bank Road, Khanpur, New Delhi 110062",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14023.396140663623!2d77.21332658715818!3d28.514189399999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce14ee7731efb%3A0x9d035b0663e24b86!2sShilpi%20Communication!5e0!3m2!1sen!2sin!4v1765424067877!5m2!1sen!2sin"
    },
    {
      id: "devli",
      name: "Devli",
      phone: "8700118194",
      address: "A-18, Khanpur Extension, Devli Road, New Delhi 110062",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d219.1209535070285!2d77.2330461363024!3d28.51159558223008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce198ec4216af%3A0x5840fff411d0e3dd!2sA-18A%2C%20Khanpur%20Extension%2C%20Khanpur%2C%20New%20Delhi%2C%20Delhi%20110080!5e0!3m2!1sen!2sin!4v1765424786223!5m2!1sen!2sin"
    },
    {
      id: "molarband",
      name: "Molarband (Badarpur)",
      phone: "9625094644",
      address: "B 66, Main Road, Molarband Village, Badarpur 110044",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14025.840695722694!2d77.3001022496297!3d28.49579961183103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce6e135979ecf%3A0xe52e998842413263!2sShilpi%20Mobile%20%26%20Electronics!5e0!3m2!1sen!2sin!4v1765424245968!5m2!1sen!2sin"
    },
    {
      id: "khanpur-2",
      name: "Khanpur (Pilli Kothi)",
      phone: "8800220591",
      address: "40/11 Pilli Kothi, PNB Bank Road, Khanpur, New Delhi 110062",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d946.9941993714917!2d77.23125530011383!3d28.514323713958248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce11489106579%3A0x14eff1714a148ab!2sSHILPI%20MOBILE%20AND%20ELECTRONICS%20PVT%20LTD!5e0!3m2!1sen!2sin!4v1765508220364!5m2!1sen!2sin"
    },
    {
      id: "sangam-vihar",
      name: "Sangam Vihar",
      phone: "8130392969",
      address: "L 2nd, Shani Bazar Road, Sangam Vihar, New Delhi 110080",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d346.61572462463187!2d77.23240919739592!3d28.4982678180422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce1af0e0e78c7%3A0x588409b0c7fada2!2sShilpi%20Communication!5e0!3m2!1sen!2sin!4v1765508117446!5m2!1sen!2sin"
    },
    {
      id: "sangam-vihar-2",
      name: "Sangam Vihar (Ratiya Marg)",
      phone: "8448368866",
      address: "E-67 Ratiya Marg, Main Road, Sangam Vihar, New Delhi 110062",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3506.160353382892!2d77.24618357549613!3d28.504822875734735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDMwJzE3LjQiTiA3N8KwMTQnNTUuNSJF!5e0!3m2!1sen!2sin!4v1765508443301!5m2!1sen!2sin"
    },
    {
      id: "pulphladpur",
      name: "Pulphladpur",
      phone: "7982332204",
      address: "A-5, Main Surajkund Road, Pulphladpur 110044",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d219.14489969950674!2d77.29009903666477!3d28.5000668469539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce6d3bc8f6eef%3A0x899700284c8413a2!2sShilpi%20Mobile%20%26%20Electronics%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1765508618279!5m2!1sen!2sin"
    },
    {
      id: "pul-pehladpur",
      name: "Pul Pehladpur",
      phone: "8287022279",
      address: "Shop No 2, Property No 33A, Pul Pehladpur, New Delhi 110044",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3505.9380750390856!2d77.23008347549633!3d28.51151077573108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDMwJzQxLjQiTiA3N8KwMTMnNTcuNiJF!5e0!3m2!1sen!2sin!4v1765508851699!5m2!1sen!2sin"
    },
    {
      id: "jaitpur",
      name: "Jaitpur (Love Kush Chowk)",
      phone: "9818712226",
      address: "I-57/5 GF Hari Nagar, Extension Badarpur, Lovekush Chowk, New Delhi 110044",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.1575751568844!2d77.32014537511236!3d28.504906475734728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce6fae60c8173%3A0xe7a3dbc19895115c!2sI%2F57%2F8%2C%20Hari%20Nagar%20Extn%2C%20Molar%20Band%2C%20New%20Delhi%2C%20Delhi%20110044!5e0!3m2!1sen!2sin!4v1765425104641!5m2!1sen!2sin"
    },
    {
      id: "madanpur-khadar",
      name: "Madanpur Khadar",
      phone: "9818712227",
      address: "H No 1-A, G/F, Madanpur Khadar Extension, New Delhi 110076",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d219.07717625595325!2d77.31171747194288!3d28.53266081716721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDMxJzU3LjQiTiA3N8KwMTgnNDIuMiJF!5e0!3m2!1sen!2sin!4v1765509121640!5m2!1sen!2sin"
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
              <h2 className="font-heading text-3xl font-semibold mb-6 text-foreground">Our Story</h2>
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
                      <a href={`tel:+91${selectedLocation.phone}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-phone">
                        +91 {selectedLocation.phone}
                      </a>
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
                        10:30 AM - 9:30 PM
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
                    <a href={`tel:+91${selectedLocation.phone}`}>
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
                  {selectedLocation.mapUrl ? (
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
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted/50">
                      <div className="text-center p-8">
                        <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Map coming soon for this location</p>
                        <p className="text-sm text-muted-foreground mt-2">{selectedLocation.address}</p>
                      </div>
                    </div>
                  )}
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
