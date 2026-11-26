# Swastik Jha, Portfolio V2

Engineering Editorial portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS 4 and Motion.

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm build && pnpm start
```

## Add your portrait

Place your photo at `public/images/swastik-portrait.jpg` (portrait orientation, around 4:5, 1200 px wide or more).
The hero detects the file at build time and replaces the placeholder automatically. No code change needed.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project**, import the repo, keep the detected **Next.js** preset.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to your production URL (used for canonical, Open Graph and sitemap). Defaults to `https://hey-swastik.vercel.app`.
4. Deploy. Vercel uses `pnpm` automatically because of `pnpm-lock.yaml` and the `packageManager` field.

## Structure

```
app/                  layout, page, metadata, OG image, robots, sitemap
components/           page sections (hero, about, projects, tech stack, contact, footer)
components/ui/        keyboard.tsx: KeyboardProvider, Key, ModifierKey, Keyboard
lib/site.ts           name, links, email, nav
lib/projects.ts       the four featured projects
lib/technologies.ts   keycap data: category, description, associated projects
lib/icons.ts          monochrome brand marks (simple-icons)
public/images/        portrait + project screenshots (from the repo READMEs)
```

## Editing content

- Contact details, links and nav: `lib/site.ts`
- Projects and screenshots: `lib/projects.ts`
- Keycaps (which key is which technology): `lib/technologies.ts`, keyed by `KeyboardEvent.code`
