# Priyaanshii Tasteworks

The official website for **Priyaanshii Tasteworks Pvt. Ltd.**, a premium hospitality group home to three brands:

- **Sukoon Tea Point** — café & beverage house (`/sukoon`)
- **Apna Adda** — family restaurant (`/apna-adda`)
- **Priyaanshii Catering & Event Management** — catering & events (`/catering`)

Built as an editorial, photography-led experience with a unified design system and per-brand personality.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router) + [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com) with a custom design-token layer
- [shadcn/ui](https://ui.shadcn.com) primitives (Radix UI)
- [Framer Motion](https://www.framer.com/motion/) for restrained micro-interactions
- [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) for forms
- [Lucide](https://lucide.dev) icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Copy `.env.example` to `.env.local` and adjust as needed:

```bash
cp .env.example .env.local
```

| Variable               | Description                                                        |
| ---------------------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Public base URL, used for canonical URLs, sitemap, robots, and OG. |

## Project Structure

```
src/
├── app/                  # App Router routes
│   ├── about/            # About page
│   ├── apna-adda/        # Apna Adda restaurant
│   ├── catering/         # Catering & events
│   ├── contact/          # Contact page
│   ├── gallery/          # Gallery with lightbox
│   ├── privacy/          # Privacy policy
│   ├── sukoon/           # Sukoon Tea Point
│   ├── terms/            # Terms & conditions
│   ├── layout.tsx        # Root layout, global metadata + Organization schema
│   ├── not-found.tsx     # 404 page
│   ├── robots.ts         # robots.txt (generated)
│   ├── sitemap.ts        # sitemap.xml (generated)
│   └── opengraph-image.tsx
├── components/
│   ├── ui/               # Design-system primitives
│   ├── layout/           # Container, Section, SectionHeader
│   ├── motion/           # Reveal, Stagger, Parallax
│   ├── site/             # Navbar, Footer, PageHero, SocialLinks, LegalLayout
│   ├── seo/              # JSON-LD structured data
│   ├── home/ sukoon/ apna/ catering/ gallery/ contact/  # page sections
├── lib/                  # Content data + config (site.ts is the source of truth)
└── styles/               # tokens.css
```

Site-wide configuration (company NAP, navigation, footer, socials) lives in [`src/lib/site.ts`](src/lib/site.ts).

## Available Scripts

| Script          | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Production build         |
| `npm start`     | Run the production build  |
| `npm run lint`  | Lint with ESLint         |

## SEO

- Per-page metadata, Open Graph, and Twitter cards
- `Organization`, `LocalBusiness`/`Restaurant`/`CafeOrCoffeeShop`, and `BreadcrumbList` JSON-LD
- Generated `sitemap.xml` and `robots.txt`
- Dynamic Open Graph image at `/opengraph-image`

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project into [Vercel](https://vercel.com/new).
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
4. Deploy — no further configuration required.

## Notes on Imagery

Photography currently uses curated Unsplash images as production stand-ins. Replace the `src` values in the `src/lib/*.ts` content files with the group's own photography before launch.
