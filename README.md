# WagonCabs website

Astro, React islands, Tailwind CSS v4 and GSAP. Pages: Home (`/`) and About us (`/about-us`).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## How the code is organised

```
src/
  pages/index.astro           Home page: assembles its sections, top to bottom
  pages/about-us.astro        About page: sections, SEO data and structured data
  layouts/BaseLayout.astro    <html>, header, footer, starts the page animations
  styles/global.css           Tailwind import and the colour/font tokens

  components/
    layout/                   SiteHeader, SiteFooter, Container, SectionHeading
    sections/                 Home page sections (Hero, TrustStrip, HowItWorks, ...)
    about/                    About page sections (AboutHero, StatsStrip, Story, Services,
                              WhyChooseUs, Faq)
    seo/SeoHead.astro         Title, description, canonical, social tags, JSON-LD
    fleet/                    React islands: FleetSection, FleetFilterBar, VehicleGrid,
                              VehicleCard, HeroSearchForm
    ui/                       Small shared pieces: Button, SelectField, Photo, Breadcrumbs

  data/                       Everything you edit to change content, with no markup
    siteInfo.ts               Phone, WhatsApp, email, address, rating
    vehicles.ts               The fleet
    fleetFilterOptions.ts     Filter choices, budget bands, defaults
    pageContent.ts            Trust points, booking steps, requirements
    aboutContent.ts           About page copy, FAQ, page title and description
    navigation.ts             Header and footer links

  lib/                        Plain functions with no UI (easy to test)
    vehicleFilters.ts         filter, sort, cheapest rate
    fleetFilterSync.ts        Keeps hero search, fleet and URL in sync
    whatsapp.ts               WhatsApp links and the prefilled booking message
    structuredData.ts         JSON-LD: business, About page, breadcrumbs, FAQ
    urls.ts                   Absolute URLs and current-page check
    buttonStyles.ts, formatters.ts

  hooks/                      React hooks: useFleetFilters, useStaggeredEntrance
  animations/                 GSAP: heroIntro, scrollReveal, initPageAnimations
  types/                      Shared TypeScript types
```

## How the pieces connect

- Static sections are Astro components, so they ship no JavaScript.
- Only the hero search form and the fleet section are React, because they are interactive.
- Submitting the hero search calls `publishFleetFilters`. That writes the filters into the URL
  (`/?seats=4&budget=under-6000`) and tells `FleetSection`, which re-filters and scrolls into view.
- "Book on WhatsApp" opens a message that already names the vehicle, price and driving choice.
- Animations: add `data-reveal` to anything that should fade up on scroll, and `data-hero-intro`
  to hero items. Visitors who prefer reduced motion see no animation.

## SEO on the About page

Target phrases: "rent a cab in Anuradhapura", "cab service Anuradhapura", "rent a cab",
"Anuradhapura cab service".

- One `<h1>`, then one `<h2>` per section, each worded around the target phrases
- Title (55 characters) and description (141 characters) live in `aboutPageMeta`
- Canonical URL, Open Graph and Twitter tags come from `SeoHead.astro`
- JSON-LD: `AutoRental` business, `AboutPage`, `BreadcrumbList`, `FAQPage`
- The FAQ text feeds both the visible page and the FAQ structured data, so they never disagree
- Every photo has a descriptive `alt` (set it on `Photo.astro`; it stays when you add `src`)
- `@astrojs/sitemap` writes `sitemap-index.xml`; `public/robots.txt` points to it

## Deploying

- `astro.config.mjs` builds `about-us.html` and serves it at `/about-us`, the same URL as the live site,
  so the page keeps its ranking. Use a host that serves `/about-us` from `about-us.html`
  (Netlify, Vercel, Cloudflare Pages do). On nginx, add `try_files $uri $uri.html =404;`.
- Check `siteUrl` in `src/data/siteInfo.ts` and `site` in `astro.config.mjs` match the real domain.
- After launch, submit `https://wagoncabs.lk/sitemap-index.xml` in Google Search Console.

## Still to fill in

- Real model names in `src/data/vehicles.ts`, plus `photoUrl` for each vehicle
- Opening hours and the Google Maps embed URL in `src/data/siteInfo.ts`
- Hero photo (`HeroSection.astro`), logo (`SiteHeader.astro`) and the requirement icons
- About page photos: pass `src="/images/..."` to `Photo` in `AboutHero.astro` and `StorySection.astro`
  (put files in `public/images/`)
- A 1200x630 link-preview image: set `socialPreviewImagePath` in `siteInfo.ts`
