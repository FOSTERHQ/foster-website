# FOSTER Website

Official corporate marketing and product showcase website for **FOSTER** — *Work better. Grow together.*

> Note: This repository is exclusively for the official FOSTER website. The FOSTER messaging and collaboration software is a separate desktop application.

## Tech Stack

- React + TypeScript
- Vite
- Plain CSS (custom properties & modular component stylesheets)
- React Router DOM
- GSAP + ScrollTrigger
- Lucide React
- ESLint

## Scripts

```bash
npm run dev      # Start Vite development server
npm run lint     # Run ESLint across the repository
npm test         # Run Vitest unit & security test suites
npm run build    # Type-check with tsc -b and build production bundle
npm run preview  # Preview the production build locally
npm run test:e2e # Run Chromium Playwright auth portal E2E (requires PostgreSQL & Mailpit)
```

## Authentication Portal

See [WEBSITE_AUTHENTICATION_IMPLEMENTATION.md](docs/WEBSITE_AUTHENTICATION_IMPLEMENTATION.md) and [WEBSITE_AUTH_INTEGRATION_MAP.md](docs/WEBSITE_AUTH_INTEGRATION_MAP.md) for the `/auth/*` authentication portal architecture, `HttpOnly` cookie + CSRF browser session model, Google Identity Services setup, and verification steps.

## Project Structure

- `public/brand/` — Official FOSTER V2.1 vector SVGs (horizontal, horizontal tagline, stacked, compact stacked, wordmark, standalone geometric F symbol, app icon, light & dark variants)
- `public/favicon/` — Dedicated FOSTER favicon SVGs and PNGs (`16px`–`256px`)
- `public/images/` — Categorized public imagery (`hero`, `products`, `features`, `company`)
- `public/fonts/` — Self-hosted `Poppins` brand font files (`Regular`, `Medium`, `SemiBold`, `Bold`, `ExtraBold`)
- `src/components/` — Reusable UI components (`Header`, `Footer`, `Button`, `Logo`, `Container`, `SectionHeading`, `ScrollToTop`)
- `src/sections/` — Homepage sections (`Hero`, `ProductEcosystem`, `Communication`, `Collaboration`, `Meetings`, `Productivity`, `Security`, `CTA`)
- `src/pages/` — Route pages (`Home`, `Products`, `About`, `Download`, `Contact`, `NotFound`)
- `src/layouts/` — Page layout wrappers (`MainLayout`)
- `src/animations/` — GSAP configuration and animation utilities
- `src/hooks/` — Reusable React hooks (`useScrollPosition`, `useMediaQuery`)
- `src/data/` — Structured navigation, product, and footer data
- `src/constants/` — Site configuration constants
- `src/styles/` — Global design tokens, reset, typography, and utilities
