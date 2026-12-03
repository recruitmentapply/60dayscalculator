# Recruitment Last Date To Apply

Last dates to apply for Indian government recruitments, with days left and the official notice for each.
Live at https://recruitmentlastdatetoapply.github.io/

## How it works

- `src/lib/recruitments.ts` is the single source of truth. A date goes in only from the recruiting
  organisation's own notice, corrigendum, careers page or official application page, with the link and
  the date it was checked. Update `SITE_CHECKED_AT` only after re-checking the sources.
- Statuses (open, closes today, closed) are computed in the browser in IST. The static HTML shows them
  as of `SITE_CHECKED_AT`.
- Each recruitment with its own page sets `pageUrl` and lives in a route group, e.g.
  `src/app/(sbi)/sbi-rajbhasha-adhikari-last-date-2026/page.tsx`. Route group folders do not appear in URLs.
- `src/lib/sbi-extensions.ts` holds SBI's printed vs final last dates for the extension record.
- `src/app/rss.xml/route.ts` builds the RSS feed from the same data.

## Adding a page

1. Add or update the row in `src/lib/recruitments.ts`.
2. Create the page under a route group and set `pageUrl`.
3. Add the page and its source files to `PAGES` in `scripts/generate-sitemap.js`.

## Commands

```bash
npm install
npm run dev     # local development
npm run build   # writes the sitemap, then the static site to out/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy-pages.yml`.
