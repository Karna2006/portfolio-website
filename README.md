# Portfolio Website

Source for my personal portfolio: a single-page site covering my projects, experience and achievements, with a working contact form and an admin-only photo manager.

**Live site:** [ayushfolio-mzwpc5kc.manus.space](https://ayushfolio-mzwpc5kc.manus.space/#home)

## Tech stack

| Layer | Tools |
|-------|-------|
| Frontend | React 19, TypeScript, Vite 7, Tailwind CSS 4, shadcn/ui (Radix), Framer Motion, wouter |
| API | Express + tRPC 11 (end-to-end typed procedures) |
| Database | MySQL via Drizzle ORM (schema and migrations in `drizzle/`) |
| Tests | Vitest |

## Structure

```
client/          React app
  src/pages/       Home, Projects, Experience, Achievements
  src/components/  UI components (shadcn/ui under components/ui)
server/          Express + tRPC server
  routers/         contact (form submissions), photos (admin uploads)
drizzle/         Database schema and SQL migrations
shared/          Types and constants shared by client and server
```

## Run locally

Requires Node 20+ and pnpm.

```bash
git clone https://github.com/Karna2006/portfolio-website.git
cd portfolio-website
pnpm install
```

Create a `.env` file:

```bash
DATABASE_URL=mysql://user:password@localhost:3306/portfolio
JWT_SECRET=any-long-random-string
```

Then:

```bash
pnpm db:push   # create tables
pnpm dev       # start the dev server
pnpm test      # run the Vitest suite
pnpm build && pnpm start   # production build
```

The admin login and image features use the hosting platform's OAuth and storage services (`OAUTH_SERVER_URL`, `BUILT_IN_FORGE_API_*`). The public pages work without them.
