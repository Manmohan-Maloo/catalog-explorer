# Catalog Explorer

A product catalog web app built with Next.js 16 and React 19. Browse, filter, and manage products sourced from the [DummyJSON](https://dummyjson.com) public API, with a persistent cart and favorites — all without a backend.

## Features

- **Browse & Search** — full-text search across product titles, descriptions, and brands
- **Filter** — by category, price range (INR), minimum rating, and veg/non-veg toggle
- **Sort** — by price (asc/desc), rating, or title
- **Pagination** — server-side when no client-only filters are active; client-side otherwise
- **Product Detail** — image carousel, reviews, stock status, shipping and warranty info
- **Cart** — add/remove/adjust quantities, persisted to `localStorage`
- **Favorites** — save products for later, persisted to `localStorage`
- **Responsive** — mobile-first grid layout that scales to 5 columns on wide screens

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4 |
| State | Zustand 5 (with `persist` middleware) |
| Components | Radix UI (Select) |
| Language | TypeScript 5 |
| Data | DummyJSON REST API |

## Project Structure

```
app/                  # Next.js App Router pages
  page.tsx            # Home — catalog listing
  items/[id]/page.tsx # Product detail
  cart/page.tsx
  favorites/page.tsx
  about/ contact/ privacy/ terms/

components/
  catalog/            # Catalog-specific components (FilterBar, HeroBanner, etc.)
  common/             # Shared components (ProductCard)
  layout/             # Header, Footer, PageWrapper
  ui/                 # Base UI primitives (Button, Modal, StarRating, etc.)
  contact/            # Contact form

hooks/                # useCart, useFavorites
stores/               # Zustand stores (cartStore, favoritesStore)
lib/                  # API client (lib/api.ts), utilities (lib/utils.ts)
types/                # TypeScript type definitions
theme/                # CSS custom properties (colors.css)
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm / yarn / bun)

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Scripts

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # ESLint
```

## Notes

- Prices are displayed in **INR** (converted from USD at a fixed rate).
- The DummyJSON API does not support combined category + search filtering — category takes precedence and search is applied client-side.
- Cart and favorites state survive page reloads via Zustand's `persist` middleware backed by `localStorage`.
- API responses are cached with a 60-second revalidation window (`next: { revalidate: 60 }`).
