# Aurelia Alpine Stays

A boutique alpine hotel booking website featuring winter destinations in Innsbruck and Chamonix. Built with Next.js 16, React 19, and Tailwind CSS v4.

![Aurelia Alpine Stays](public/images/hero-alpine-hotel.webp)

## Features

- **Room browsing** with filters (destination, room type, capacity, price range, amenities)
- **Room detail pages** with image gallery, facts, amenities, and booking panel
- **Booking flow** with date selection, guest form, and confirmation
- **Responsive design** across mobile, tablet, and desktop
- **AI-generated WebP imagery** — 9 unique images, zero duplicates, ~1.8 MB total
- **OKLCH color system** with custom design tokens
- **Custom SVG logo** and brand identity

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.2 (App Router, Turbopack) |
| UI | React 19.2 |
| Styling | Tailwind CSS v4 |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| Fonts | Fraunces (headings) + Geist (body) |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage (hero, search, locations, rooms, amenities)
│   ├── booking/page.tsx      # Booking form + confirmation
│   ├── rooms/
│   │   ├── page.tsx          # Room listing with filters
│   │   └── [id]/page.tsx     # Room detail page
│   ├── layout.tsx            # Root layout with fonts
│   └── globals.css           # Design tokens, colors, shadows
├── components/
│   ├── ui/                   # Button, Card, Input, Select, Badge, Skeleton, etc.
│   ├── layout/               # SiteHeader, SiteFooter
│   ├── rooms/                # RoomCard, RoomFilterPanel, RoomGallery, etc.
│   ├── booking/              # BookingForm, PriceSummary, ConfirmationCard
│   └── locations/            # LocationCard, FeaturedLocations
├── lib/
│   ├── data/
│   │   ├── rooms.ts          # 6 rooms across 2 hotels
│   │   └── hotels.ts         # 2 hotel locations
│   └── utils.ts              # formatPrice, cn, generateConfirmationCode
public/
└── images/                   # 9 unique WebP images (~1.8 MB total)
```

## Data

- **2 hotels**: Innsbruck (Austria), Chamonix (France)
- **6 rooms**: King rooms, suites, studios, family chalets, terrace rooms
- **9 images**: Hero, room interiors, lounge, spa, breakfast — all AI-generated WebP, each used exactly once

## Design System

- **Colors**: OKLCH color space for perceptual uniformity
- **Shadows**: 5-level depth system (xs → xl) using OKLCH opacity
- **Typography**: Fraunces serif for headings, Geist sans for body
- **Border radius**: Consistent `rounded-xl` across all interactive elements
- **Focus styles**: Subtle 1px accent outline on keyboard navigation

## Author

**Jack Pision**
- [GitHub](https://github.com/Jack-Pision)
- [X / Twitter](https://x.com/Jack_pision)

## License

This is a demo portfolio project.
