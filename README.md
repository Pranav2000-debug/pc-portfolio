# pc-portfolio

Personal site of Pranav Chandra, Software Engineer at Ahoy Labs. Live at
[pc-portfolio-ashen.vercel.app](https://pc-portfolio-ashen.vercel.app).

A name hero with a WebGL warp lens over a cursor-driven fluid, a scroll-morph card, a work index with live diagram
previews, and case study pages whose architecture diagrams draw themselves as you scroll.

## Stack

- Next.js 16 (App Router, Turbopack, React Compiler), React 19, TypeScript
- Tailwind CSS 4 with shadcn-style tokens (dark only, "Carbon & Signal" palette)
- `motion` via `LazyMotion` + `m` components, Lenis smooth scroll
- WebGL effects: Splash Cursor from React Bits (hero) and Starfield from shadcn.io (cards), loaded with `next/dynamic` after first paint
- Contact form: route handler sending mail through nodemailer

## Structure

```
app/                     layout, page, work/[slug] (case studies), globals.css (tokens), api/contact
components/
  layout/                Navbar, Footer
  sections/<name>/       one folder per page section
  shared/                Section, SectionHeader, Container, Cursor, GridFrame, Magnetic, SwapIcon, Reveal, ...
  ui/                    shadcn primitives (button, badge, card, input, textarea)
  effects/               SplashCursor (vendor), StarfieldSurface, WarpName + warp/ (raw WebGL2 port of WarpText)
  work/                  case study page pieces: ArchitectureDiagram, CaseStudyStory, StepList
  providers/             MotionProvider, SmoothScroll
hooks/                   useCssColors (theme tokens for WebGL), useMediaQuery
lib/                     data.ts (all content), types.ts, utils.ts
scripts/                 check-bundle-size.mjs
```

All copy lives in `lib/data.ts`; sections only render it.

## Develop

```bash
npm install
npm run dev
```

The contact form needs `EMAIL_USER` and `EMAIL_PASS` (a Gmail app password) in `.env.local`.

## Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run check-bundle-size   # after a build: critical-path JS of the home page against its budget
```

The bundle budget counts only the JS the home page needs before it can hydrate. Heavy pieces belong behind
`next/dynamic`; if the check fails, `npx next analyze` shows what grew.

## Accessibility and motion

WCAG 2.2 AA colour contrast, visible focus, keyboard navigation and 44px touch targets. With
`prefers-reduced-motion`, smooth scroll and Splash Cursor are off, Starfield shows a still frame, and every animation renders its final state.
