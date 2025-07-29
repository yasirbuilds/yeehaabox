# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` - Runs Shopify Hydrogen dev server with codegen
- **Build for production**: `npm run build` - Builds using Shopify Hydrogen with codegen  
- **Preview production build**: `npm run preview`
- **Lint code**: `npm run lint` - ESLint with comprehensive React/TypeScript rules
- **Type checking**: `npm run typecheck` - TypeScript compiler check without emit
- **Generate GraphQL types**: `npm run codegen` - Shopify Hydrogen codegen for GraphQL

## Architecture Overview

### Tech Stack
- **Framework**: Remix with Shopify Hydrogen (v2025.1.3)
- **Styling**: Tailwind CSS with custom design system  
- **TypeScript**: Strict configuration with path mapping (`~/*` → `app/*`)
- **Build**: Vite with Hydrogen optimizations
- **GraphQL**: Auto-generated types from Shopify Storefront API

### Key Architecture Patterns

**Route Structure**: Uses Remix file-based routing with Hydrogen's enhancements
- Localized routes with `($locale)` prefix for internationalization
- Account management routes under `/account`
- E-commerce routes: `/products`, `/collections`, `/cart`, `/search`

**Layout System**: Centralized in `app/layout.tsx` with `PageLayout` component
- Header/Footer loaded via GraphQL fragments in `app/lib/fragments.ts`
- Deferred loading pattern for below-the-fold content (footer)
- Critical data loaded first (header) for performance

**Component Organization**:
- `/components/sections/` - Page-specific sections (Hero, About, Testimonials, etc.)
- `/components/ui/` - Reusable UI components (Accordion, Checkbox, Label)
- `/components/icons/` - SVG icon components
- `/components/` - Core e-commerce components (Cart, Product, Search)

**Context Management**:
- Hydrogen context via `app/lib/context.ts` with session, cache, and i18n
- ScrollContext for smooth scrolling behavior (`app/context/ScrollContext.tsx`)
- Aside context for mobile menu, cart, and search overlays

**GraphQL Integration**:
- Fragment-based queries in `app/lib/fragments.ts`
- Deferred loading pattern for performance
- Auto-generated types in `storefrontapi.generated.d.ts`

### Key Features
- **SEO Optimized**: Comprehensive meta tags, structured data, and sitemap generation
- **Performance**: Critical/deferred loading, preconnects, DNS prefetching
- **Analytics**: Google Analytics 4 integration with proper nonce handling
- **Popups**: Morgan reseller popup and discount code modal system
- **Mobile-First**: Responsive design with mobile menu and search overlays

### Development Patterns
- Use existing GraphQL fragments when adding new queries
- Follow the deferred loading pattern for non-critical data
- Maintain the component organization structure
- Use TypeScript path mapping (`~/`) for imports
- Implement proper error boundaries for route errors

### Testing & Quality
No specific test framework configured - check with team for testing approach before adding tests.