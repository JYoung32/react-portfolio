# Joseph Young — Portfolio (v2)

A single-page portfolio built with React, TypeScript, and Vite, deployed on Vercel. Projects and sections are modular: adding one means adding a file, not editing components.

> **Status:** MVP in development on the `v2` branch. The original 2020 site (Create React App) is preserved in `master`'s history.

## Features

- Hero, Skills, Projects, and Contact sections on one scrolling page
- Projects loaded from typed content files, with category filter and "show all"
- Light/dark theme: follows the OS setting, remembers a manual choice
- Contact form backed by a Vercel serverless function (`/api/contact`) that sends email through Resend
- Resume download
- Responsive, keyboard accessible, respects reduced-motion settings

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19, TypeScript (strict), CSS Modules + CSS variables |
| Build | Vite |
| Fonts | IBM Plex Sans / IBM Plex Mono (self-hosted via `@fontsource`) |
| API | Vercel Functions (Web-standard `Request`/`Response`) |
| Email | Resend REST API (swappable, see `api/_lib/email.ts`) |
| Lint | oxlint |

## Getting started

Requires Node.js 20.19+ (22 LTS recommended).

```bash
npm install
npm run dev        # site at http://localhost:5173 (no /api, see below)
```

### Running the contact form locally

`npm run dev` serves the front end only, so the form shows an error when submitted. To run the API too:

```bash
npm i -g vercel
cp .env.example .env.local   # fill in RESEND_API_KEY
vercel dev                   # site + /api at http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check everything, then build to `dist/` |
| `npm run typecheck` | Type-check the app, config, and API without building |
| `npm run lint` | Lint with oxlint |
| `npm run preview` | Serve the production build locally |

## Environment variables

Set in Vercel → Project → Settings → Environment Variables (and in `.env.local` for `vercel dev`). Never commit real values.

| Name | Purpose |
|---|---|
| `RESEND_API_KEY` | API key from resend.com |
| `CONTACT_TO_EMAIL` | Where contact messages are delivered |
| `CONTACT_FROM_EMAIL` | Sender address. Use `onboarding@resend.dev` until a domain is verified in Resend |

If any are missing, the form tells visitors to email directly instead of failing silently.

## Project structure

```
api/
  contact.ts              POST /api/contact (wires real dependencies)
  _lib/                   not deployed as endpoints
    contactHandler.ts     request handling, testable with fake dependencies
    email.ts              EmailProvider interface + Resend implementation
    rateLimit.ts          in-memory per-visitor rate limiter
src/
  config/site.config.ts   section registry (order, nav, on/off)
  content/                all site text and data
    profile.ts            name, title, intro, links, resume, headshot
    skills.ts             skill groups
    projects/*.ts         one file per project
    loadProjects.ts       collects project files automatically
  lib/                    pure logic (no React)
    contact.ts            validation shared by form and API
    contactClient.ts      form → API request
    projects.ts           sort, filter, content checks
  hooks/                  useTheme, useActiveSection
  components/             shared UI (Navbar, ThemeToggle, TagList, ...)
  sections/               one folder per page section
  styles/                 tokens.css (design tokens), global.css
  types/                  shared TypeScript types
public/                   static files (images, resume.pdf, favicon)
docs/                     architecture and how-to guides
```

## Documentation

- [Architecture](docs/architecture.md): how the pieces fit and why
- [Adding a project](docs/adding-a-project.md)
- [Adding a section](docs/adding-a-section.md)
- [Changelog](CHANGELOG.md)

## Deployment

Vercel builds every push. `master` deploys to production; other branches get preview URLs. `vercel.json` pins the framework to Vite (build: `npm run build`, output: `dist`) so Vercel never falls back to the old Create React App settings, and files in `api/` become serverless functions.

## Testing

A test suite (Vitest, React Testing Library, Playwright, axe) is planned for after the MVP is finalized. The logic is already split into pure functions (`src/lib`, `api/_lib`) so it can be tested without a browser or real email.
