# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — start the dev server (Turbopack, the Next.js 16 default bundler)
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — ESLint via the flat config in `eslint.config.mjs` (`eslint-config-next` core-web-vitals + typescript rules)

There is no test runner configured in this project yet (no Jest/Vitest/Playwright and no `test` script).

## Architecture

CoSpread Locator is an early-stage Next.js App Router project ("Your Number 1 Item Locator") — a search UI for finding products, businesses, and locations.

- `app/layout.tsx` — root layout; loads the Geist sans/mono fonts and sets page metadata.
- `app/page.tsx` — home route, composes `Container` + `SearchInput`.
- `app/components/` — presentational components, one subfolder per feature area (e.g. `Search/SearchInput.tsx`). No shared component library or state management is set up yet; components are plain function components with local `useState`.
- Styling is Tailwind CSS v4 (`@import "tailwindcss"` in `app/globals.css`, configured via `@tailwindcss/postcss`), not the classic `tailwind.config.js`.
- `NEXT_PUBLIC_COSPREAD_MARKET_API_BASE_URL` (in `.env.local`, gitignored) is the only environment variable defined so far — the base URL for the market/locator backend API. No API client or fetch layer exists in the codebase yet; this is likely the next integration point.
- Path alias `@/*` maps to the repo root (`tsconfig.json`).

Since this Next.js version diverges from training data (per `AGENTS.md`), consult `node_modules/next/dist/docs/` for current App Router APIs before assuming behavior from prior Next.js knowledge — this matters especially for routing, caching/data-fetching, and config option names, which are the areas most likely to have changed.

## Business solutions (`solutions/`)

Each file in `solutions/` documents a business solution/feature area for this app. Read the relevant one before implementing in that area.

- `solutions/search.md` — the search feature: CoSpread (cospread.com) lets customers find businesses, business locations, and the products/services they offer. Result views: List and search. Searchable resources today: Businesses and Blof (as named in the source doc — confirm this before relying on it, it may be a typo). Users can geosearch with a configurable radius; each resource type has its own filters; the search input must be front-and-center on landing.
- The backend API this app talks to lives in the sibling repo `../cospread-api` (outside this repo root).
