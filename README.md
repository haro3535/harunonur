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
