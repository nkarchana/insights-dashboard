# Insights Dashboard

[![CI](https://github.com/nkarchana/insights-dashboard/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/nkarchana/insights-dashboard/actions/workflows/ci.yml)

A healthcare facility quality benchmarking dashboard built with Next.js and TypeScript. It lets a signed-in user compare quality measures across facilities, regions and programs over several years, with server-side filtering and pagination, trend charts and mock authentication.

> **Status: work in progress.** Sign-in, the metrics API and the paginated table are working. Filters and charts are being built next. See the [roadmap](#roadmap).
>
> **All data is synthetic.** It is generated for this project and does not come from any real organisation or client.

<!-- Add a screenshot or GIF here once the dashboard page works: ![Dashboard screenshot](docs/screenshot.png) -->
<!-- Add the live link here after deployment: **Live demo:** https://your-app.vercel.app -->

## Features

- [x] Strict TypeScript, ESLint (with accessibility rules), Prettier
- [x] CI on every push with GitHub Actions
- [x] Mock authentication with a signed `httpOnly` session cookie and protected `/dashboard` route
- [x] Typed REST endpoint (`/api/metrics`) with server-side pagination
- [x] Paginated facility table, with the page number stored in the URL
- [ ] Filters for year, region and program, stored in the URL so views are shareable
- [ ] Trend and comparison charts
- [x] Jest and React Testing Library set up, with first unit and component tests
- [ ] Tests for the dashboard features
- [ ] Performance and accessibility pass, then deployment

Tick each box as the feature lands.

## Tech stack

| Area      | Tools                                                       |
| --------- | ----------------------------------------------------------- |
| Framework | Next.js (App Router), React, TypeScript (strict mode)       |
| Styling   | Tailwind CSS                                                |
| Quality   | ESLint, Prettier, Jest, React Testing Library               |
| CI        | GitHub Actions: format check, lint, type check, test, build |
| Planned   | A charting library, TanStack Query                          |

## Getting started

Requirements: Node.js 22 or newer and npm.

```bash
git clone https://github.com/nkarchana/insights-dashboard.git
cd insights-dashboard
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev
```

On Windows PowerShell, use `copy .env.example .env.local` instead of `cp`.

Open [http://localhost:3000](http://localhost:3000).

### Demo login

The demo credentials come from environment variables, so no password is stored in the code. After you create `.env.local` (see below), sign in with the values you set for `DEMO_EMAIL` and `DEMO_PASSWORD`. The example file suggests `demo@example.com`.

This is a mock login for demonstration only. Do not reuse the password anywhere else.

### Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Never commit `.env.local`.

| Variable         | Purpose                                                         |
| ---------------- | --------------------------------------------------------------- |
| `SESSION_SECRET` | Secret (at least 32 characters) used to sign the session cookie |
| `DEMO_EMAIL`     | Email address of the demo user                                  |
| `DEMO_PASSWORD`  | Password of the demo user                                       |

Generate a session secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Scripts

| Command                | What it does                                                   |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Start the development server                                   |
| `npm run build`        | Create a production build                                      |
| `npm run start`        | Run the production build                                       |
| `npm run lint`         | Run ESLint                                                     |
| `npm run typecheck`    | Generate Next.js route types, then run the TypeScript compiler |
| `npm test`             | Run the Jest test suite                                        |
| `npm run test:watch`   | Re-run tests when files change                                 |
| `npm run format`       | Format all files with Prettier                                 |
| `npm run format:check` | Check formatting without changing files                        |

## Project structure

```
src/
  app/
    login/page.tsx        # sign-in form
    dashboard/page.tsx    # protected dashboard page
    api/login/route.ts    # checks credentials, sets the session cookie
    api/metrics/route.ts  # paginated metrics API (verifies the session)
  components/
    MetricsTable.tsx      # paginated table
  lib/
    metrics.ts            # pagination logic
    session.ts            # session token helpers
  types/metrics.ts        # shared domain types
  data/generate.ts        # seeded synthetic data
  proxy.ts                # redirects signed-out users to /login
```

## Architecture decisions

Short notes on the choices behind the project.

- **Next.js instead of plain React.** The dashboard needs authentication, server-side filtering and pagination, and a typed API. Route handlers, the proxy and server rendering keep the API and UI in one repository. SEO is not a factor because the app is behind a login. For a purely client-side tool, Vite and React would be a fine choice.
- **Server-side pagination (filtering next).** The API returns one page at a time, so the browser never needs the full dataset. The pagination logic is a plain function, which keeps it easy to test.
- **State in the URL.** The page number is already stored in the query string, and year, region and program filters will join it, so views can be shared and bookmarked, and the back button works.
- **Mock authentication.** A demo user signs in and receives a signed `httpOnly` cookie, and the proxy (`src/proxy.ts`) redirects signed-out users away from `/dashboard`. The metrics API also verifies the session itself, so it does not rely on the proxy alone. This is for demonstration only. A production system would use a real identity provider, and passwords would be hashed with a slow, salted algorithm such as Argon2id.
- **Strict TypeScript.** `strict` mode plus `noUncheckedIndexedAccess` and `noImplicitOverride`, so unsafe indexing and accidental overrides are caught at compile time.
- **Tooling in CI.** Formatting, linting, type checking, tests and the production build run on every push, so `main` always stays green.

## Roadmap

Done: mock authentication, protected route, `/api/metrics` with pagination, paginated table.

Next:

1. Filters for year, region and program, stored in the URL
2. Charts for trends and comparisons
3. Data fetching with TanStack Query, and tests for key components
4. Performance and accessibility pass, then deploy

## Contributing and licence

This is a personal portfolio project, so it is not set up for outside contributions. A licence has not been added yet.
