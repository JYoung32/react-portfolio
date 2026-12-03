# Changelog

## [2.0.0] — Unreleased (`v2` branch)

Full rebuild of the 2020 portfolio.

### Added
- Vite + React 19 + TypeScript (strict) project
- Single-page layout: Hero, Skills, Projects, Contact
- Section registry (`src/config/site.config.ts`) and auto-loaded project content files
- Project status (`active`, `in-progress`, `legacy`) controlling demo-link visibility
- Category filter and "show all" for projects
- Light/dark theme with OS default and saved preference
- Contact form with shared validation, honeypot, and `/api/contact` Vercel function (Resend, rate limited)
- Design tokens, IBM Plex fonts, minimal + technical visual style
- Docs: README, architecture, adding a project, adding a section

### Changed
- Project media: 76 MB of GIFs replaced with cropped stills (~100 KB total); personal data in sample screenshots blurred
- Headshot resized (2.7 MB → 39 KB)

### Removed
- Create React App, Bootstrap, Reactstrap, react-responsive, Font Awesome
- Heroku build script and dead Heroku demo links
