# Swastik Jha | Portfolio V2

A redesigned personal portfolio built in an **Engineering Editorial + Swiss Minimalism** style: oversized typography, generous whitespace, one accent color and a light-first theme with a dark-mode toggle.

Live: https://hey-swastik.vercel.app

## Highlights

- **Editorial hero** with a dedicated portrait frame and a single orchestrated CSS entrance.
- **Selected Work**: four featured projects, each with a real screenshot and a repository link. NeuroPlay Lab and CloudDev Agent also have an **Interface / System flow** switch with a full-size diagram viewer.
- **Interactive mechanical keyboard** for the tech stack:
  - A full Mac-style layout with 44 technology keycaps, color-coded by category (Frontend, Backend, AI, Web3, Infrastructure).
  - Hover a key for its name and category, and click or tap it for a description and the projects it was used in.
  - Physical key presses animate the matching on-screen key.
  - On narrow screens it scrolls sideways so the proportions stay intact.
- **Splash loader** that plays once per session while the page loads. It is skipped for reduced-motion users and for no-JS visitors.
- **Accessible and responsive**: semantic HTML, visible focus states, keyboard navigation and `prefers-reduced-motion` support, with no horizontal overflow on mobile.
- **SEO ready**: metadata, Open Graph image, JSON-LD, `robots.txt` and `sitemap.xml`.

## Featured Projects

| Project | Stack |
| --- | --- |
| [Sol Coinflip](https://github.com/swastikjha008-jpg/sol-coinflip) | React, TypeScript, Vite, Solana, Canvas2D, Wallet Adapter, Upstash Redis, Vercel Functions |
| [NeuroPlay Lab](https://github.com/swastikjha008-jpg/Neuroplay-lab) | Next.js, React, TypeScript, Node.js, Socket.IO, Tailwind CSS, Docker |
| [WebLine Wallet](https://github.com/swastikjha008-jpg/WebLine---Wallet) | React, TypeScript, Vite, wagmi, viem, TanStack Query, Tailwind CSS, Canvas2D |
| [CloudDev Agent](https://github.com/swastikjha008-jpg/Clouddev-agent) | Next.js, TypeScript, Node.js, Fastify, Google Gemini, Docker, PostgreSQL, Prisma, WebSockets, AWS, Turborepo |

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, shadcn-compatible structure (`components.json`, `cn` utility) |
| Animation | Motion (`motion/react`), CSS keyframes |
| Icons | Lucide React, Tabler Icons, Simple Icons (brand marks on keycaps) |
| Fonts | Space Grotesk (headings), Geist (body), bundled locally |
| Package manager | pnpm |
| Deployment | Vercel |

## Getting Started

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint
pnpm build && pnpm start
```

## Project Structure

```
app/                  layout, page, metadata, OG image, robots, sitemap
components/           page sections (hero, about, projects, tech stack, contact, footer, loader)
components/ui/        keyboard.tsx, modern-loader.tsx and helpers
lib/site.ts           name, links, email, navigation
lib/projects.ts       the four featured projects
lib/technologies.ts   keycap data: category, description, associated projects
lib/icons.ts          monochrome brand marks
public/images/        portrait and project screenshots / diagrams
```

## Customizing

- **Portrait:** replace `public/images/swastik-portrait.jpg` (portrait orientation, about 4:5).
- **Contact details and links:** `lib/site.ts`
- **Projects and screenshots:** `lib/projects.ts`
- **Keycaps:** `lib/technologies.ts`, keyed by `KeyboardEvent.code`
- **Loader text:** the `words` list in `components/site-loader.tsx`

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import it at https://vercel.com/new and keep the **Next.js** preset.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to your production URL (used for canonical, Open Graph and the sitemap).
4. Deploy.

## Contact

- Email: swastikjha008@gmail.com
- LinkedIn: https://www.linkedin.com/in/swastik-jha-2779a7314
- GitHub: https://github.com/swastikjha008-jpg
