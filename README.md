# Northline Climate Co.

A premium marketing website for a residential and commercial HVAC company. Built to be reskinned: the business name, phone number, colors, fonts, copy and photos each live in one file.

**Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, GSAP + ScrollTrigger, Lenis.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck
npm run lint
npm test             # unit tests for the lead endpoint
npm run test:e2e     # browser tests, after npm run build
```

Node 20 or newer.

## Demo mode

Northline is a fictional business, so `demo` is `true` in `src/siteConfig.ts`. While it is on, every page carries a "Demo site" strip, search engines are told not to index the site, ratings and reviews are left out of the structured data, and form entries are checked and then discarded.

For a real client, follow [docs/launch-checklist.md](docs/launch-checklist.md) and only then set it to `false`. See also [docs/brief.md](docs/brief.md) and [docs/runbook.md](docs/runbook.md).

## Rebrand it in five files

| What you want to change | File |
| --- | --- |
| Business name, phone, address, hours, license, rating, stats, offer, financing terms, cities, navigation | `src/siteConfig.ts` |
| Colors, the warm/cool temperature range, radius, spacing, motion timing | `src/design-tokens.ts` |
| Fonts | `src/styles/fonts.ts` |
| Services, testimonials, FAQs, plans, team, process steps, blog posts | `src/content/*.ts` |
| Photography | `src/content/images.ts` |

### 1. Business details: `src/siteConfig.ts`

Everything a visitor can read about the business comes from here: name, tagline, phone, email, address, hours, license number, review rating, trust signals, the exit offer and promo code, financing APRs and terms, social links and the list of cities served. The header, footer, JSON-LD schema, sitemap, Open Graph images and every page pull from it. Change the name once and it changes everywhere.

To add a city, add an entry to `cities` with a slug, latitude, longitude and a short blurb. It gets its own landing page at `/service-areas/<slug>`, a dot on the map and a line in the sitemap.

### 2. Brand colors: `src/design-tokens.ts`

The palette (navy, ember, ice, paper, pearl), the thermostat range and the motion easings are defined here and injected as CSS variables. Tailwind reads those variables, so there is no second place to update. Swap `ember` and `ice` for a plumber's or electrician's brand colors and the whole site follows, including the hero shader gradient stops in `src/components/sections/home/HeroBackdrop.tsx` (the three `vec3` color lines near the top).

### 3. Fonts: `src/styles/fonts.ts`

Fraunces (display) and Inter (text), loaded through `next/font`. Replace either import with another Google font or a local font file and keep the same CSS variable names.

### 4. Copy: `src/content/`

- `services.ts`: the 9 services. Each has a headline, intro, benefits, warning signs, pricing guidance, FAQs and meta description. Add an entry and a detail page appears at `/services/<slug>`.
- `site-content.ts`: testimonials, FAQs, the "why us" reasons, process steps, maintenance plans and pricing, team bios, values, certifications, booking form options and the price ranges behind the Instant Estimate quiz.
- `posts.ts`: blog articles, written as simple typed blocks.

### 5. Photos: `src/content/images.ts`

Placeholder photography is served from Unsplash. Each image has a key (`acRepair`, `furnace`, `team1` and so on). Replace the URL with your own, or drop files in `public/` and point to them. If you host images on another domain, add it to `images.remotePatterns` in `next.config.ts`. Every photo gets the same color grade from the `.photo-grade` class in `src/styles/globals.css`.

The logo mark is `src/components/ui/Logo.tsx` and the favicon is `src/app/icon.svg`.

## Leads

The booking form, the Instant Estimate quiz and the exit offer all post to `src/app/api/lead/route.ts`. The endpoint accepts only the fields and choices the forms offer, limits size and frequency, and drops bot submissions with a honeypot field. Its logs never contain what a visitor typed.

To deliver leads somewhere real, turn `demo` off and set one environment variable:

```
LEAD_WEBHOOK_URL=https://hooks.example.com/your-endpoint
```

Each lead is forwarded as JSON with a unique `leadId`. The visitor only sees a success message once the destination has accepted it. That works out of the box with Zapier, Make, n8n, Slack incoming webhooks or a CRM webhook. If `demo` is off and this is not set, the forms show an error with the phone number.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New > Project** and import the repository. The defaults are correct: framework Next.js, build command `next build`.
3. Under **Environment Variables**, add `LEAD_WEBHOOK_URL` if you have one.
4. Deploy. Then add the production domain under **Settings > Domains** and set the same URL as `url` in `src/siteConfig.ts`, so canonical links, the sitemap and Open Graph images point at the right place.

Or from the command line: `npx vercel` for a preview, `npx vercel --prod` for production.

## What's inside

```
src/
  siteConfig.ts          business details (single source of truth)
  design-tokens.ts       colors, temperature range, motion
  content/               services, testimonials, FAQs, posts, images
  styles/                fonts and global CSS
  lib/                   temperature store, SEO helpers, lead helpers, hooks
  components/
    ui/                  Button, Icon, Modal, Accordion, Field ...
    motion/              SmoothScroll, Cursor, Magnetic, SplitText, Reveal, CountUp ...
    layout/              Header, Footer, MobileBar, Preloader
    forms/               BookingForm, EstimateModal, ExitIntent
    sections/            page sections, home sections in sections/home
  app/                   routes, sitemap, robots, manifest, OG images, /api/lead
```

### Pages

Home, Services and 9 service detail pages, Maintenance Plans, Financing, About, Reviews, Service Areas and a landing page per city, Blog and articles, Book Now, Privacy, Terms and a 404.

### The temperature system

A single store in `src/lib/temperature.ts` holds the "temperature" of the site, from 60 to 84 degrees. The thermostat on the home page writes to it and the accent color across the whole site follows: icy cyan when it is cold, pearl when it is just right, ember orange when it is hot. Any component can read it with `useTemperature()`.

### Motion and accessibility

- Visitors with `prefers-reduced-motion` get a still hero, no smooth scrolling, no pinned sections and instant transitions.
- Touch devices use native scrolling and a lighter hero render loop.
- All interactive pieces work from the keyboard, including the thermostat (arrow keys), the before/after slider, the carousel, the city list beside the map and both multi-step forms. Focus is always visible and dialogs trap focus.
- The preloader and headline reveal are pure CSS, so the largest paint is never blocked on JavaScript. Returning visitors in the same session skip the preloader.

### SEO

Unique titles and descriptions per page, generated Open Graph images, `HVACBusiness` and `LocalBusiness` JSON-LD, `FAQPage`, `Service`, `Article` and breadcrumb schema, `sitemap.xml`, `robots.txt` and a web manifest. All of it is generated from `siteConfig.ts` and the content files.

## Before going live

Work through [docs/launch-checklist.md](docs/launch-checklist.md).
