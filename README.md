# Amna Naveed — Portfolio

A production-ready personal portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Stack

- **Next.js 15** (App Router, React 19)
- **TypeScript** — strict mode, zero errors
- **Tailwind CSS** — custom design tokens (see `tailwind.config.ts`)
- **Framer Motion** — scroll reveals, modal transitions, animated counters
- **Lucide React** — icon set

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

> Note: `next/font` fetches Space Grotesk, Inter and JetBrains Mono from Google Fonts at build time, so an internet connection is required during `npm run build`.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Assembles all sections
  globals.css         Design tokens, glass/gradient utilities
  robots.ts / sitemap.ts
components/
  Navbar.tsx, Hero.tsx, About.tsx, TechStack.tsx,
  Projects.tsx, ProjectModal.tsx, Experience.tsx,
  OpenSource.tsx, Achievements.tsx, Contact.tsx, Footer.tsx
  ui/                Reusable primitives (AuroraBackground, TiltCard,
                      MagneticButton, ScrollReveal, AnimatedCounter, TypingText)
lib/
  data.ts             All portfolio content — edit this to update copy
public/
  images/profile.png  Feathered hero photo
  resume.pdf           Downloadable CV
```

## Editing content

Everything text-based (experience, projects, tech stack, achievements, contact links)
lives in `lib/data.ts`. Update that file — the UI re-renders automatically.

## Design tokens

| Token | Value |
|---|---|
| Background | `#0B1120` |
| Surface | `#111827` |
| Primary accent (violet) | `#7C3AED` |
| Secondary accent (cyan) | `#22D3EE` |
| Display font | Space Grotesk |
| Body font | Inter |
| Mono font | JetBrains Mono |

## Deployment

Deploys cleanly to Vercel — connect the repo and it will detect the Next.js
build automatically. Update `metadataBase` / sitemap URL in `app/layout.tsx`
and `app/sitemap.ts` to your real domain before deploying.
