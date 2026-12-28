# Insights Dashboard

[![CI](https://github.com/nkarchana/insights-dashboard/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/nkarchana/insights-dashboard/actions/workflows/ci.yml)

A healthcare facility quality benchmarking dashboard built with Next.js and TypeScript. It lets a signed-in user compare quality measures across facilities, regions and programs over several years, with server-side filtering and pagination, trend charts and mock authentication.

> **Status: work in progress.** The foundation (tooling and CI) is in place and the features below are being built week by week. See the [roadmap](#roadmap).
>
> **All data is synthetic.** It is generated for this project and does not come from any real organisation or client.

<!-- Add a screenshot or GIF here once the dashboard page works: ![Dashboard screenshot](docs/screenshot.png) -->
<!-- Add the live link here after deployment: **Live demo:** https://your-app.vercel.app -->

## Features

- [x] Strict TypeScript, ESLint (with accessibility rules), Prettier
- [x] CI on every push with GitHub Actions
- [ ] Mock authentication with an `httpOnly` session cookie and protected `/dashboard` route
- [ ] Typed REST endpoint (`/api/metrics`) with server-side filtering and pagination
- [ ] Paginated facility table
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
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo login

> Fill this in once the mock auth is built.

- Username: `demo@example.com`
- Password: `change-me`

These are demo credentials for a mock login only. Do not reuse them anywhere else.

### Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Never commit `.env.local`.

| Variable         | Purpose                                |
| ---------------- | -------------------------------------- |
| `SESSION_SECRET` | Secret used to sign the session cookie |

> Add this section once the auth is built, and create the `.env.example` file with the variable names but no values.

## Scripts

| Command                | What it does                                                   |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Start the development server                                   |
| `npm run build`        | Create a production build                                      |
| `npm run start`        | Run the production build                                       |
| `npm run lint`         | Run ESLint                                                     |
| `npm run typecheck`    | Generate Next.js route types, then run the TypeScript compiler |
| `npm test`             | Run the Jest test suite                                        |
| `npm run format`       | Format all files with Prettier                                 |
| `npm run test:watch`   | Re-run tests when files change                                 |
| `npm run format:check` | Check formatting without changing files                        |

## Project structure

Planned layout (update it to match the repo as it grows):

```
src/
  app/
    (auth)/login/        # login page
    dashboard/           # protected dashboard
    api/metrics/         # metrics route handler
  components/            # table, filters, pagination, charts
  lib/                   # data access, auth helpers, formatters
  types/                 # shared domain types
  data/                  # generated synthetic data
```

## Architecture decisions

Short notes on the choices behind the project.

- **Next.js instead of plain React.** The dashboard needs authentication, server-side filtering and pagination, and a typed API. Route handlers, middleware and server rendering keep the API and UI in one repository. SEO is not a factor because the app is behind a login. For a purely client-side tool, Vite and React would be a fine choice.
- **Server-side filtering and pagination.** The table is filtered and paged on the server so the browser never needs the full dataset.
- **Filters in the URL.** Year, region, program and page live in the query string, so views can be shared and bookmarked, and the back button works.
- **Mock authentication.** A demo user signs in and receives a signed `httpOnly` cookie, and middleware protects `/dashboard`. This is for demonstration only. A production system would use a real identity provider, and passwords would be hashed with a slow, salted algorithm such as Argon2id.
- **Strict TypeScript.** `strict` mode plus `noUncheckedIndexedAccess` and `noImplicitOverride`, so unsafe indexing and accidental overrides are caught at compile time.
- **Tooling in CI.** Formatting, linting, type checking, tests and the production build run on every push, so `main` always stays green.

## Roadmap

1. Mock authentication and protected route
2. `/api/metrics` with filtering and pagination, and the first paginated table
3. Filters stored in the URL
4. Charts for trends and comparisons
5. Data fetching with TanStack Query, and tests for key components
6. Performance and accessibility pass, then deploy

## Contributing and licence

This is a personal portfolio project, so it is not set up for outside contributions. A licence has not been added yet.
