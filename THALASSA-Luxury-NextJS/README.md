# THALASSA Luxury — Next.js

A bilingual Arabic/English luxury beauty-studio and boutique frontend built with Next.js 14, React and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Included routes

- `/` — Home / الرئيسية
- `/services` — Service catalogue
- `/service/hair`, `/service/nails`, `/service/makeup`, `/service/skin` — Expanded service menus
- `/booking` — Appointment request flow
- `/shop` — Product catalogue with search, category filter and sorting
- `/product/oil` and other product IDs — Product details
- `/cart` — Shopping bag with quantity controls and local persistence
- `/checkout` — Checkout information form (payment is not connected)
- `/about` — Brand story
- `/gallery` — Categorised gallery
- `/contact` — Contact form
- `/account` — Account UI placeholder
- `/admin` — Admin overview
- `/admin/services`, `/admin/products`, `/admin/bookings`, `/admin/orders`, `/admin/customers`, `/admin/team`, `/admin/offers`, `/admin/content`, `/admin/reports` — Admin section previews

## Design system

- Palette: warm oyster ivory, muted Aegean teal, soft sage and restrained champagne accents.
- Arabic typography: Cairo. English display typography: Cormorant Garamond; UI typography: DM Sans.
- Responsive layouts, bilingual copy, RTL/LTR switching, animated hero, ambient background motion, reveal transitions and refined hover states.
- Reduced-motion preferences are respected.

## Important production notes

This repository is a frontend implementation and interactive prototype. Booking requests currently open an email draft; no live slot inventory or double-booking prevention is connected. Checkout does not collect payment. Account sign-in and admin actions are demonstration interfaces. Before production, connect a secure backend/database, authentication and role-based access, booking availability/locking, transactional email/SMS, shipping/tax rules, and a PCI-compliant payment provider such as Stripe. Replace indicative service prices, stock, contact details, imagery and sample dashboard figures with approved business data.

Google Fonts and remote Unsplash images require an internet connection. The generated THALASSA hero artwork is included locally at `public/images/thalassa-hero.png`; the Hair Studio category photo is also included locally at `public/images/services/hair-styling.webp`. Other category photos are loaded from their listed remote image sources.

## THALASSA motion update

The ambient background uses a calm oyster-ivory base with very soft sea-glass and champagne light. Movement is deliberately slow and low-contrast, rather than a saturated full-screen ocean effect.

The project now includes:
- A subtle moving sea-glass light wash behind the homepage and inner routes, with a slow champagne reflection and no high-contrast ripple pattern.

- A typography-only THALASSA splash screen. Its background, light reflections, star, logo and tagline are built with React and CSS; no splash image is required.
- A soft ocean-light atmosphere layered over the homepage hero.
- Persistent ambient ocean-light movement across the entire site, including secondary routes and while scrolling.
- Scroll-triggered reveals for homepage sections and the secondary pages.
- Staggered service, product and gallery card entrances.
- Refined hover feedback, image zoom, button sheen and a compact glass navigation state after scrolling.
- Reduced-motion support for visitors who prefer fewer animations.

The main implementation files are `app/SplashScreen.tsx`, `app/layout.tsx`, `app/page.tsx`, `app/[...slug]/page.tsx` and `app/globals.css`.

## Expanded service catalogue

The service menu contains four categories and 19 bookable options across hair, nails, makeup and skincare. Body-care services have been removed from the catalogue. Selecting a treatment opens the booking request with that treatment preselected. All displayed service prices are illustrative starting prices and must be replaced with the studio's approved price list before launch.
