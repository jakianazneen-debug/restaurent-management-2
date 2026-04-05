# Foody - Food Ordering Website

## Concept & Vision
Foody is a premium food ordering experience that feels warm, inviting, and delicious. The design evokes the feeling of walking into a cozy Italian trattoria — warm colors, soft shadows, and beautiful food photography. Every interaction should make users hungry and eager to order.

## Design Language

### Aesthetic Direction
Warm Mediterranean vibes with modern minimalism. Think rustic elegance meets contemporary UI — soft shadows, generous white space, and appetizing food imagery.

### Color Palette
- **Primary**: #FF6B35 (Warm Orange - appetite-inducing)
- **Secondary**: #2D3436 (Charcoal - text and accents)
- **Accent**: #00B894 (Fresh Green - freshness indicators)
- **Background**: #FFF8F5 (Warm Cream)
- **Card Background**: #FFFFFF
- **Text Primary**: #2D3436
- **Text Secondary**: #636E72

### Typography
- **Headings**: 'Playfair Display' - elegant serif for warmth
- **Body**: 'Inter' - clean sans-serif for readability
- **Accent**: 'Dancing Script' - for decorative elements

### Spatial System
- Base unit: 4px
- Card border-radius: 24px
- Button border-radius: 12px
- Generous padding: 24px-48px sections

### Motion Philosophy
- Smooth hover transitions (300ms ease)
- Subtle scale on card hover (1.02)
- Floating animation on decorative elements
- Fade-in on scroll for food cards

## Layout & Structure

### Page Structure
1. **Navbar** - Fixed top, glass-morphism effect
2. **Hero Section** - Full viewport height, split layout
3. **Food Section** - Grid of delicious offerings
4. **Footer** - Simple contact info

### Responsive Strategy
- Mobile-first approach
- Breakpoints: 640px (sm), 768px (md), 1024px (lg)
- Single column on mobile, split on tablet+

## Features & Interactions

### Navbar
- Logo with hover glow effect
- Smooth scroll to sections
- Cart icon with item count badge
- Sign Up button with gradient

### Hero Section
- Large heading with gradient text
- Two CTA buttons: "View Menu" (filled), "Book a Table" (outlined)
- Star rating with user avatars
- Floating decorative leaves animation

### Food Cards
- Hover: lift effect with enhanced shadow
- Quick add to cart button
- Veg/Non-veg indicator
- Price display with currency

### Offer Badge
- Floating badge with pulse animation
- Percentage off display
- Condition text below

## Component Inventory

### Navbar
- States: default, scrolled (with shadow)
- Mobile: hamburger menu

### Hero
- Animated text entrance
- Image with subtle float animation

### FoodCard
- Default: soft shadow, white bg
- Hover: elevated, scale 1.02
- Add to cart: icon button with hover color change

### OfferBadge
- Floating position
- Subtle pulse animation
- Orange gradient background

## Technical Approach
- React 18 with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Icons for iconography
- Swiper for carousel functionality
