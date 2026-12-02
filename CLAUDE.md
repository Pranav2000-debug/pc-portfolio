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

- `lib/data.ts`: all site content (skills, experience, projects, certifications, contact, about).
- `components/sections/`: one component per page section.
- `app/api/contact/route.ts`: contact form email via nodemailer (Gmail). Needs `EMAIL_USER` and `EMAIL_PASS`.
  Rate limiting is a Vercel WAF rule on `/api/contact`, not code.

## Checks

`npx tsc --noEmit`, `npm run lint`, `npm run build`.
