# pc-portfolio

Personal portfolio site: Next.js (App Router), React, TypeScript, Tailwind CSS, motion. Deployed on Vercel.

## Next.js: read the bundled docs first

The installed Next.js version may be newer than your training data, with breaking changes to APIs,
conventions and file structure. Before writing Next.js code, read the relevant guide in
`node_modules/next/dist/docs/` (index: `node_modules/next/dist/docs/llms.txt`) and heed deprecation notices.

If `next dev` or `next build` prints an upgrade reminder (for example a security advisory), stop and
report it to the user instead of upgrading on your own.

`agentRules: false` in `next.config.ts` stops Next from writing these rules into `AGENTS.md`. Next still
writes its upgrade-reminder block there, so `AGENTS.md` is gitignored.

## Layout

- `lib/data.ts` (+ `lib/types.ts`): all site content. Sections render it and hold no copy of their own.
- `components/sections/<name>/`: one folder per page section. Shared pieces in `components/shared/`, shadcn
  primitives in `components/ui/`, WebGL effects in `components/effects/` (vendor files from React Bits).
- Theme tokens (shadcn names plus `highlight`, `background-alt`, `background-alt-2`) live in `app/globals.css`.
- Motion: `LazyMotion strict` at the root, so components use `m.*` from `motion/react-m`, never `motion.*`.
  React Compiler is on: no `useCallback`, `useMemo` or `memo`.
- `app/api/contact/route.ts`: contact form email via nodemailer (Gmail). Needs `EMAIL_USER` and `EMAIL_PASS`.
  Rate limiting is a Vercel WAF rule on `/api/contact`, not code.

## Checks

`npx tsc --noEmit`, `npm run lint`, `npm run build`, then `npm run check-bundle-size` (critical-path JS budget).
