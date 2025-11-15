# Design Guidelines: Shilpi Mobile & Electronics Website

## Design Approach

**Reference-Based E-Commerce Pattern**
Drawing inspiration from successful e-commerce platforms (Flipkart, Amazon, Shopify stores) while incorporating trust signals appropriate for an established local business (since 1981). The design balances modern digital aesthetics with traditional credibility markers.

**Core Principles:**
- Trust and heritage visualization
- Product-focused layouts with generous product imagery
- Clean, scannable information hierarchy
- Mobile-first responsive design (critical for Indian market)

---

## Typography

**Font Families:**
- **Primary:** Inter (Google Fonts) - Clean, professional, excellent readability
- **Display/Headers:** Poppins - Slightly geometric, modern Indian market appeal
- **Accent/Numbers:** DM Sans - Price displays and statistics

**Type Scale:**
- Hero Headline: Poppins 48px/56px (mobile: 32px/40px), font-weight-700
- Section Headers: Poppins 36px/44px (mobile: 28px/36px), font-weight-600
- Product Titles: Inter 18px/26px, font-weight-600
- Body Text: Inter 16px/24px, font-weight-400
- Price (Primary): DM Sans 24px/32px, font-weight-700
- Price (Small): DM Sans 18px/24px, font-weight-600
- Labels/Meta: Inter 14px/20px, font-weight-500

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **4, 6, 8, 12, 16, 24**
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-24
- Card gaps: gap-6, gap-8
- Grid gaps: gap-4 (mobile), gap-6 (desktop)

**Container Widths:**
- Max content width: max-w-7xl (1280px)
- Product grids: max-w-6xl
- Text content: max-w-4xl
- Centered containers: mx-auto with px-4 (mobile), px-6 (tablet), px-8 (desktop)

**Grid Systems:**
- Product grid: grid-cols-1 (mobile), grid-cols-2 (sm), grid-cols-3 (md), grid-cols-4 (lg)
- Category chips: Horizontal scroll on mobile, grid-cols-5 on desktop
- Quick highlights: grid-cols-1 (mobile), grid-cols-3 (desktop)

---

## Component Library

### Navigation Header
- Sticky top header with shop logo (provided), max-height: 80px
- Desktop: Horizontal nav links (Home, Products, About, Contact)
- Mobile: Hamburger menu with slide-in drawer
- Header includes: Shop name, phone (tap-to-call on mobile), Instagram icon
- Background: Semi-transparent with backdrop blur when scrolled

### Hero Section
**Full-width hero banner (min-height: 500px desktop, 400px mobile)**
- Large hero image showcasing electronics/device montage
- Overlay gradient for text readability
- Headline: "Shilpi Mobile — Electronics You Can Trust"
- Subheadline: "Since 1981 — Mobiles, accessories, laptops, TVs & home appliances"
- Primary CTA: Large button with blurred background, "See Products"
- Optional secondary: Outlined button, "Visit Store"
- Badge in corner: "Trusted Since 1981" with heritage styling

### Quick Highlights Strip
Three-column grid (stack on mobile) with icon cards
- Each card: Icon (80px), heading (18px), description (14px)
- Icons: Location pin, Shield/warranty, Rupee/payment
- Cards have subtle borders, rounded-lg, p-6
- Minimal hover lift effect

### Product Cards
**Standard card structure:**
- Image container: aspect-ratio-square with object-cover
- Badge position: absolute top-right ("SALE" badge if on_sale, "FEATURED" star badge)
- Product name: 2-line truncate, font-weight-600
- Price display: Large DM Sans, strike-through for original if on sale
- Discount percentage: Small badge near price (e.g., "20% OFF")
- Quick View button: Appears on hover (desktop), always visible (mobile)
- Card hover: Subtle shadow lift, scale-102
- Rounded corners: rounded-xl, border: 1px subtle

### Featured Products Carousel
- Swiper.js implementation with 3 products visible (desktop), 1 (mobile)
- Navigation arrows: Outside container on desktop, overlaid on mobile
- Pagination dots below carousel
- Auto-play: 5s interval with pause on hover
- Card styling matches product card standards

### Category Chips
- Horizontal scrollable row (overflow-x-auto)
- Each chip: px-6, py-3, rounded-full, border-2
- Active state: filled background, inactive: outlined
- Icon + text layout (optional icons)
- Smooth scroll behavior

### Filters & Sorting Panel (Products Page)
- Sticky sidebar (desktop): w-64, filters stacked vertically
- Mobile: Slide-up drawer/modal with "Filters" button
- Filter sections: Category checkboxes, price range slider, featured toggle, sale toggle
- Sorting dropdown: Positioned top-right of product grid
- Clear filters button

### Customizable Showcase Section (Products Page)
**Admin-managed highlight area positioned above main product grid:**
- Editable section title: Poppins 32px, centered or left-aligned
- Handpicked product grid: 3-4 products in horizontal scroll (mobile), grid (desktop)
- Same product card styling as main grid
- Distinct visual separation: background tint or border-top/bottom
- Spacing: py-16 to differentiate from main grid

### Quick View Modal
- Full-screen overlay with backdrop-blur
- Modal: max-w-4xl, centered, rounded-2xl
- Two-column layout (desktop): Image gallery (60%) | Details (40%)
- Mobile: Stacked layout
- Image gallery: Main image + thumbnail strip below
- Details section: Name, price, stock indicator, SKU, category tags, description
- CTA: "Call to Buy" button (large, prominent)
- Close button: top-right corner, "X" with ESC key support

### Admin Panel Components
**Login page:**
- Centered card, max-w-md, rounded-xl, shadow-2xl
- Logo at top, form fields with labels, checkbox for "Remember me"
- Submit button: full-width

**Dashboard:**
- Stat cards: 3-column grid
- Each card: Icon, number (large DM Sans 48px), label
- Subtle background gradients

**Product Management:**
- Table view: Responsive table with product thumb, name, price, category, actions
- Action buttons: Edit (pencil icon), Delete (trash icon), inline
- Add Product: Top-right prominent button
- Form layout: Two-column (desktop), stacked (mobile)
- Image upload: Drag-and-drop zone with preview thumbnails
- Toggle switches: Featured/On Sale with clear labels

### Footer
- Three-column layout (desktop), stacked (mobile)
- Column 1: Shop name, tagline "Trusted Since 1981"
- Column 2: Address, phone, hours
- Column 3: Instagram link with icon, social proof ("Follow us for updates")
- Bottom bar: Copyright, minimal links
- Spacing: py-12, generous padding

---

## Images

### Hero Section Image
**Large hero banner image required:**
- Showcase: Device montage (mobiles, laptops, TVs, appliances arranged aesthetically)
- Style: Modern, bright, clean product photography
- Dimensions: 1920x800px (desktop), optimize for mobile crop
- Overlay: Dark gradient from bottom (0.6 opacity) for text contrast

### Product Images
- Square ratio preferred (1:1), minimum 800x800px
- Clean white/neutral backgrounds for product photos
- Support up to 5 images per product
- Lazy loading implementation

### Category Icons/Images
- Optional: Small representative images for category chips (64x64px icons or product silhouettes)

### About Page
- Optional: Shop photo or team photo to build trust
- Embedded Google Maps for location

---

## Animations

**Minimal, purposeful animations:**
- Page transitions: Fade-in only
- Product card hover: Subtle lift (translateY -2px), shadow increase
- Carousel: Smooth slide transitions (300ms ease)
- Modal: Fade + scale entrance (200ms)
- No scroll-triggered animations, no parallax effects