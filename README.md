# Cozy Cubs Australia website

Next.js 16 storefront for **Cozy Cubs Australia** ([www.cozycubs.au](https://www.cozycubs.au)): home & living products, gifts, and made-to-order custom printed doona cover sets with an online designer that shows a live print preview.

## Tech stack
- **Framework:** Next.js 16 App Router
- **Catalog, checkout and customers:** Square (Catalog, Orders, Payments, Web Payments SDK)
- **Email:** Resend
- **File storage:** Vercel Blob (customer artwork uploads, generated blog posts)
- **Analytics:** Google Analytics 4 (optional, enabled by `NEXT_PUBLIC_GA_MEASUREMENT_ID`)
- **SEO:** dynamic sitemap, robots, web manifest and Schema.org JSON-LD

## Getting started
```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

## Scripts
| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run lint` | Lint with oxlint |
| `npm test` | Unit tests (Node's built-in test runner) |

## Configuration
Every environment variable is documented in [.env.example](./.env.example). The public site URL lives in one place, [src/lib/site.js](./src/lib/site.js).

`/social-studio` is a staff tool. Its APIs reject every request until `SOCIAL_STUDIO_SECRET` is set, and staff enter that key on the page.
