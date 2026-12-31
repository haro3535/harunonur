# harunonur.com

Personal site of Harun Onur, software & data engineer.

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS 4, Geist fonts
- Static, one page; light and dark follow the system setting
- Vercel Analytics and Speed Insights

## Editing content

All copy lives in `src/content/site.ts`: hero text, about, experience, projects and the toolbox.
Items marked `TODO` are placeholders to confirm.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

The old `/about` and `/projects` URLs redirect to the matching sections (see `next.config.ts`).

## SEO and icons

- Metadata, Open Graph and Twitter cards: `src/app/layout.tsx`
- Share image (1200×630), generated at build: `src/app/opengraph-image.tsx`
- Structured data (WebSite, ProfilePage, Person): `src/lib/seo.ts`
- `sitemap.xml`, `robots.txt` and the web app manifest: `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`
- Icons: `src/app/icon.svg` (source), `favicon.ico`, `apple-icon.png`, and maskable PNGs in `public/`

To verify the site in Google Search Console or Bing Webmaster Tools, paste the code into `metadata.verification` in `layout.tsx`.
