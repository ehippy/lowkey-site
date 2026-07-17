# lowkey-site

A minimalist, fast, and offline-friendly marketing site for [lowkey](https://getlowkey.app) — a quiet little app that helps you consistently show up in your relationships.

## What is lowkey?

Fun, consistent, personalized nudges to help you be more thoughtful in your relationship. Small gestures, big impact. No pressure, just care.

## Tech Stack

- **[Astro 5](https://astro.build)** — static site generator with island architecture
- **Vanilla CSS** — custom properties for theming, no heavy frameworks
- **Inter font** — Google Fonts, loaded with display swap
- **Schema.org JSON-LD** — structured data for SEO
- **Sitemap** — auto-generated via Astro's built-in sitemap

## Project Structure

```
lowkey-site/
├── public/
│   ├── robots.txt          # Crawl directives
│   ├── favicon.png         # Site favicon
│   └── lowkey_logo.png     # Brand logo for OG images
├── src/
│   ├── assets/             # Images and static assets
│   ├── components/
│   │   ├── CTA.astro       # Call-to-action / email signup section
│   │   ├── Features.astro  # Feature cards section
│   │   ├── Footer.astro    # Site footer
│   │   ├── Header.astro    # Fixed header with logo nav
│   │   ├── Hero.astro      # Hero section with notification demo
│   │   ├── SpotsRemaining.astro  # Live waitlist counter (API-fed)
│   │   └── StructuredData.astro  # JSON-LD SEO component
│   ├── layouts/
│   │   └── Layout.astro    # Base HTML layout with head/structured data
│   ├── pages/
│   │   ├── index.astro     # Landing page
│   │   └── error.astro     # Custom 404 page
│   └── styles/
│       └── global.css      # Global styles, theme variables, components
├── astro.config.mjs        # Astro config with sitemap
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Build

All commands are run from the root of the project, from a terminal:

| Command | Action |
| :--- | :--- |
| `npm install` | Installs dependencies |
| `npm run dev` | Starts local dev server at `localhost:4321` |
| `npm run build` | Build your production site to `./dist/` |
| `npm run preview` | Preview your build locally, before deploying |

## Deployment

This site targets `getlowkey.app` and is built for static hosting. Astro generates a fully static `dist/` directory suitable for:

- Cloudflare Pages
- Vercel
- Netlify
- Any static hosting provider

## Contributing

This is a personal project site. Open an issue or PR with improvements — especially around:

- SEO enhancements (structured data, meta tags)
- Performance improvements
- Content copy updates
- Accessibility improvements
