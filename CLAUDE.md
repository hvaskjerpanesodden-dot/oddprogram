# Library Program Generator

## Project Goal
A web-based tool that pulls events from a library's Google Calendar, auto-generates a formatted program in one of several layouts, allows staff to edit the result in-browser, and exports a print-ready PDF.

## Access
- Hosted online (web app, accessible by library staff via browser)
- Google Calendar OAuth for data source

## Layouts
Six layout templates, all adaptive (fewer events = layout adjusts gracefully):

| ID | Format | Description |
|----|--------|-------------|
| `leaflet` | A4 double-sided | Tri-fold brochure: 3 columns per side, one panel is the front cover. 6 panels total. |
| `poster-a4` | A4 poster | Single-page poster layout |
| `poster-a3` | A3 poster | Single-page poster layout |
| `poster-a2` | A2 poster | Single-page poster layout |
| `poster-a1` | A1 poster | Single-page poster layout |
| `poster-a0` | A0 poster | Single-page poster layout |

## Program Periods
- **Monthly** (default): Events for the upcoming/current month
- **Weekly**: Events for a specific week

## Edit Interface
- After auto-generation, staff can edit the layout in-browser before printing
- Editable elements: event text, titles, descriptions, layout tweaks
- WYSIWYG — what you see is what prints

## Workflow
1. Staff opens the web app
2. Connects/logs in with the library's Google account (one-time OAuth setup)
3. Selects: layout + period (monthly/weekly)
4. App fetches events from Google Calendar and generates the program
5. Staff reviews and edits in the browser
6. Staff exports/prints as PDF

## Tech Stack (proposed)
- **Frontend + Backend**: Next.js (React UI + API routes in one app)
- **Google Calendar API**: `googleapis` npm package, OAuth2
- **Layout rendering**: HTML/CSS with print stylesheets (browser renders exactly what prints)
- **PDF export**: Browser `window.print()` or Puppeteer server-side PDF generation
- **Hosting**: TBD — options: Vercel, self-hosted VPS, Railway

## Confirmed Decisions
- **Hosting**: Proisp (need to confirm plan type — shared hosting vs VPS, affects stack)
- **Auth**: Single login — library's Google account, one-time OAuth setup
- **Event fields**: All standard fields available as optional (title, date/time, location, description, age group, price, registration link, etc.)
- **Branding**: Flexible/configurable — logo, colors, fonts to be defined later; keep layout code easy to retheme
- **Language**: Norwegian (Bokmål). Date format: dd.mm.yyyy. Support æ/ø/å throughout.

## Open Questions
- [ ] Proisp plan type: shared hosting (PHP) or VPS? — **critical for stack decision**
- [ ] One fixed Google Calendar, or selectable from multiple calendars on the account?

## Current Status
- Project initialized 2026-04-14
- Requirements defined, no code yet
- Architecture proposed, awaiting decisions on hosting + auth

## File Structure (planned)
```
program-generator/
├── CLAUDE.md
├── README.md
├── app/                     # Next.js app
│   ├── api/                 # API routes (Google Calendar, PDF export)
│   ├── components/          # UI components
│   │   ├── editor/          # Edit interface
│   │   └── layouts/         # Layout templates (leaflet, posters)
│   └── lib/                 # Google API client, event processing
├── public/                  # Static assets (logo placeholders)
└── package.json
```
