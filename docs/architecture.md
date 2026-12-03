# Architecture

## Goals

1. **Modular:** projects and sections are added by adding files.
2. **Low maintenance:** static front end plus one small serverless function.
3. **Testable:** logic lives in pure functions with injected dependencies.

## Page composition

```
index.html ── inline theme script (sets data-theme before paint)
   └─ main.tsx ── fonts, tokens.css, global.css
        └─ App.tsx
             ├─ Navbar      items generated from the section registry
             ├─ <main>      renders each enabled section from site.config.ts
             │    ├─ Hero      (id "top", not in nav)
             │    ├─ Skills
             │    ├─ Projects  ← content/loadProjects.ts ← content/projects/*.ts
             │    └─ Contact   → POST /api/contact
             └─ footer
```

### Section registry (`src/config/site.config.ts`)
An ordered array of `SectionDefinition` objects. `App` renders the enabled ones in order; `Navbar` shows the ones with `showInNav`. Every section receives `{ id, label }`, uses `id` as its anchor, and renders its own heading from `label`.

### Project content (`src/content/projects/`)
Each file `export default { ... } satisfies Project`. `loadProjects.ts` uses Vite's `import.meta.glob` to pull them all in at build time, then sorts them (featured → `order` → title). In development, `findContentProblems` logs duplicate slugs, bad slugs, and projects with no visible links.

**Status rules:** the demo link is shown only when `status` is `active`. `in-progress` and `legacy` projects show the code link only, so visitors never land on a dead demo.

## Theme

- Colors, type, and spacing are CSS variables in `src/styles/tokens.css`.
- `<html data-theme="light|dark">` switches the color set.
- The inline script in `index.html` sets the attribute before React loads, preventing a flash of the wrong theme. `useTheme` takes over after that.
- No saved choice → follows the OS setting, including live changes. Toggle → saved in `localStorage` (failures are ignored; the toggle still works for that visit).

## Contact flow

```
ContactForm ──validateContact──▶ (errors? show inline, focus first)
     │
     └─ sendContactMessage ── POST /api/contact (JSON)
                                   │
                         api/contact.ts (wires env + Resend + rate limiter)
                                   │
                         contactHandler:
                           1. rate limit by IP ─────────▶ 429
                           2. parse JSON ───────────────▶ 400
                           3. validateContact (shared) ─▶ 400 + field errors
                           4. honeypot filled ──────────▶ 200 (silently dropped)
                           5. env missing ──────────────▶ 500 "email me directly"
                           6. provider.send ── fails ───▶ 502
                           7. ──────────────────────────▶ 200 { ok: true }
```

- **Shared validation:** `src/lib/contact.ts` is imported by both the form and the function, so the rules can't drift apart. It uses no browser- or Node-specific APIs.
- **Dependency injection:** `createContactHandler` receives the rate limiter, email factory, and logger, so tests can pass fakes.
- **Provider interface:** `EmailProvider.send()` hides Resend. Switching providers means adding a new factory in `email.ts`.
- **Rate limiting** is in memory per function instance: it stops rapid repeats, not a determined attacker. Upgrade path: a shared store (e.g. Upstash Redis) behind the same `RateLimiter` interface.

### Import extensions in `api/`
Files in `api/` import with `.js` extensions (e.g. `./_lib/email.js`) even though the source is `.ts`. This is standard for TypeScript compiled to Node ES modules: the import names the file as it will exist after compilation. Front-end code doesn't need this because Vite resolves imports itself. **First deploy should confirm** Vercel resolves `../../src/lib/contact.js` correctly; if not, move `contact.ts` into a shared folder both sides can import.

## TypeScript configuration

| Config | Covers | Environment |
|---|---|---|
| `tsconfig.app.json` | `src/` | Browser (DOM types) |
| `tsconfig.node.json` | `vite.config.ts` | Node |
| `tsconfig.api.json` | `api/`, `src/lib/contact.ts` | Node (no DOM) |

All are `strict`. `npm run typecheck` (`tsc -b`) checks all three.

## Media

Legacy project images are still frames cropped from the 2020 screen recordings (the originals were 9–50 MB GIFs). Personal data in the Freelancers sample data is blurred. Revived projects will get new screenshots.

## Known limitations / future work

- Rate limiting is per instance (see above).
- Hero intro text is a draft (requirements Q13).
- Resume and headshot are 2020 placeholders (Q6, Q12).
- ServiceNow category exists in the schema; it appears in the filter once a project uses it.
