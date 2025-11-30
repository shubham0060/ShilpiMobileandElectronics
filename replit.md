# Shilpi Mobile & Electronics - Official Website

## Project Overview
A modern, full-featured e-commerce catalog website for Shilpi Mobile & Electronics, an offline electronics shop serving customers since 1981. The website allows customers to browse products online and includes a secure admin panel for product management.

## Tech Stack
- **Frontend**: React 18 with TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with Node.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT-based admin authentication with bcrypt password hashing
- **Image Upload**: Multer for handling product images
- **State Management**: React Query (TanStack Query)
- **Routing**: Wouter for client-side routing

## Features

### Public Pages
1. **Homepage**
   - Hero section with brand message and call-to-action
   - Quick highlights (location, warranty, payment options)
   - Featured products carousel (auto-play, responsive)
   - Category preview chips
   - Call-to-action band

2. **Products Page**
   - Filterable product grid (category, price range, featured, on sale)
   - Sorting options (price, featured, newest)
   - Customizable showcase section (admin-managed)
   - Quick View modal with product details
   - Responsive design with mobile filters

3. **About & Contact Page**
   - Brand story and history
   - Product categories overview
   - Store location with Google Maps embed
   - Contact information and operating hours
   - Instagram integration

### Admin Panel (Protected)
1. **Dashboard**
   - Overview statistics (total products, featured, on sale)
   - Quick action cards

2. **Product Management**
   - Complete CRUD operations
   - Multi-image upload (up to 5 images per product)
   - Fields: name, description, price, sale price, category, stock, SKU
   - Featured and On Sale toggles
   - Product listing with search and filters

3. **Showcase Section Manager**
   - Customize products page featured section
   - Editable section title
   - Drag-and-drop product selection

4. **Categories Management**
   - Add/delete product categories
   - Auto-generated slugs

## Default Admin Credentials
- **Username**: admin
- **Password**: admin123

## Database Schema

### Tables
- **users**: Admin users with hashed passwords
- **categories**: Product categories (name, slug)
- **products**: Product catalog with images, pricing, stock info
- **showcase_section**: Customizable featured section configuration

## API Endpoints

### Public Endpoints
- `GET /api/products` - List all products (supports filtering)
- `GET /api/products/:id` - Get single product
- `GET /api/categories` - List all categories
- `GET /api/showcase` - Get showcase section configuration

### Protected Admin Endpoints (require JWT)
- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/validate` - Validate JWT token
- `POST /api/upload` - Upload product images (multipart/form-data)
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/categories` - Create category
- `DELETE /api/categories/:id` - Delete category
- `PUT /api/showcase` - Update showcase section

## File Structure
```
client/
  src/
    components/       # Reusable UI components
    pages/           # Route pages (Home, Products, About, admin/*)
    lib/             # Utilities (queryClient)
    hooks/           # Custom React hooks
server/
  supabase.ts       # Supabase client configuration
  routes.ts         # API endpoints
  storage.ts        # Data access layer (SupabaseStorage)
  index.ts          # Express server setup
shared/
  schema.ts         # Shared TypeScript types and Drizzle schema
uploads/
  products/         # Uploaded product images
```

## Design Guidelines
- Modern, clean e-commerce aesthetic
- Typography: Inter (body), Poppins (headings), DM Sans (prices)
- Color scheme: Professional blues and neutrals
- Responsive design (mobile-first)
- Component-based architecture using shadcn/ui
- Consistent spacing (4, 6, 8, 12, 16, 24px units)

## Development

### Running the App
```bash
npm run dev
```
Server runs on port 5000 (frontend and backend on same port)

### Database Operations
```bash
npm run db:push        # Push schema changes to database
npm run db:push --force # Force push if needed
```

### Environment Variables
- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_ANON_KEY` - Supabase anonymous/public API key
- `SESSION_SECRET` - JWT secret key (auto-configured)
- `PORT` - Server port (default: 5000)

## Security Features
- Bcrypt password hashing (10 rounds)
- JWT-based authentication with 7-day expiration
- Protected admin routes with token validation
- Input validation using Zod schemas
- File upload validation (image types, size limits)
- HTTPS enforced in production

## Recent Changes (November 2025)
- Integrated Supabase for persistent data storage
- Implemented complete e-commerce catalog with admin panel
- Added JWT-based authentication system
- Implemented Multer-based image upload
- Created customizable showcase section feature
- Added comprehensive product filtering and sorting
- Implemented PrivateRoute authentication guards
- Added Zod validation for all API endpoints

## User Preferences
None specified yet.

## Known Issues
None currently.
