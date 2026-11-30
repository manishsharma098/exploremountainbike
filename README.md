# Explore — mountain biking site

Simple Next.js App Router project.

## Folder structure

```
baklava-next/
├── public/                 # images, icons (static files)
│   ├── img/                # website images (.webp)
│   └── images/             # extra source photos
├── src/
│   ├── app/                # pages (URL = folder name)
│   │   ├── layout.tsx      # one shared layout (nav + footer)
│   │   ├── page.tsx        # home  → /
│   │   ├── not-found.tsx   # 404 page
│   │   ├── globals.css     # all styles
│   │   ├── about/          # → /about
│   │   ├── contact/        # → /contact
│   │   ├── experiences/    # → /experiences
│   │   ├── journal/        # → /journal
│   │   │   └── [slug]/     # → /journal/some-post
│   │   ├── trips/          # → /trips
│   │   │   └── [slug]/     # → /trips/some-trip
│   │   └── destinations/
│   │       └── [slug]/     # → /destinations/zermatt
│   ├── components/         # reusable UI pieces
│   │   └── home/           # home-only sections
│   ├── lib/                # data + helpers
│   └── types/              # TypeScript globals
├── next.config.mjs
├── package.json
└── tsconfig.json
```

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Notes

- Import with `@/` → points to `src/` (example: `@/components/Nav`)
- 404 hides nav/footer with a CSS class (`is-404`)
- Images for the site live in `public/img/*.webp`
