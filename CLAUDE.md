# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test runner is configured yet.

## Architecture

Next.js 16 app using the App Router with TypeScript, Tailwind CSS v4, and React 19.

- `src/app/` — App Router root. `layout.tsx` is the root layout (Geist fonts, global CSS). `page.tsx` is the home route.
- `src/app/globals.css` — Global styles and Tailwind imports.
- New routes go under `src/app/<route>/page.tsx`; shared UI components should live in `src/components/`.

Tailwind v4 is configured via `@tailwindcss/postcss` (no `tailwind.config.*` file — config lives in CSS using `@theme`).
