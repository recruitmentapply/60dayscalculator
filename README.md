# Recruitment Last Date To Apply

Last dates to apply for Indian government recruitments, with days left and the official notice for each.
Live at https://recruitmentlastdatetoapply.github.io/

## How it works

- `src/lib/recruitments.ts` is the single source of truth. A date goes in only from the recruiting
  organisation's own notice, corrigendum, careers page or official application page, with the link and
  the date it was checked. Update `SITE_CHECKED_AT` only after re-checking the sources.
- Statuses (open, closes today, closed) are computed in the browser in IST. The static HTML shows them
  as of `SITE_CHECKED_AT`.
- A recruitment with its own page sets `pageUrl` and lives in a route group, e.g.
  `src/app/(sbi)/sbi-rajbhasha-adhikari-last-date-2026/page.tsx`. Route group folders do not appear in URLs.
- Shared tools: `LastDateCountdown`, `KeyDatesTimeline`, `AgeOnCutoff`, `AtAGlance` (frame only),
  `RelatedLastDates`, `PageTrail`. Shared explanations live once, on `/how-we-check-dates/`.
- `src/lib/sbi-extensions.ts` holds SBI's printed vs final last dates for the extension record.
- `src/app/rss.xml/route.ts` builds the RSS feed from the same data.
- `scripts/check-unique-pages.mjs` runs after every build and fails it when pages share template text
  (see [Automated check](#7-automated-check-what-the-build-enforces)).

## Commands

```bash
npm install
npm run dev            # local development
npm run build          # sitemap -> static site in out/ -> uniqueness check
npm run check:unique   # re-run the uniqueness check on an existing out/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy-pages.yml`. If the uniqueness
check fails, the deploy stops.

---

# Page-worthiness checklist

Read this before creating or editing any recruitment page. It exists because Google treats *many pages
made mainly to rank, with little value of their own* as scaled content abuse, whether a person, a script or
an AI made them. A shared layout is fine. Shared **text** with the names swapped is not.

The checklist has eight parts. Parts 1, 2 and 7 are hard gates: fail one and the page is not published.

## 1. Gate: does this recruitment deserve its own page?

Every verified recruitment goes on the homepage list. A separate page is made only when the answer to
**question A is yes and at least two of B–H are yes**. Write the answers in the PR description.

| | Question | Example that passes |
|---|---|---|
| A | Have you read the full official notice yourself, today, and can you cite page numbers? | SBI Rajbhasha: 13-page PDF read, pages cited |
| B | Are there two or more deadlines people confuse (apply, fee, edit, print, correction window)? | SBI: print date only on the IBPS form |
| C | Does the official site make the notice hard to find or easy to mix up? | SBI card does not name the post; a look-alike card sits below it |
| D | Is there an extension history or pattern you can show from primary sources? | SBI 2026-27: 7 of 9 extended |
| E | Does the notice contain a rule that changes what applicants must do and that most job sites skip? | SBI: Hindi answers typed in Inscript or Remington (GAIL) |
| F | Is there a cut-off date and relaxation table worth an age check? | Exim: two posts, two age bands |
| G | Are many people likely to apply (large vacancy count, recurring exam searched every year)? | SSC, IBPS, RRB cycles |
| H | Will you keep the page updated after the last date (admit card, exam, result)? | Commit to it in the PR |

If the gate fails, the recruitment stays a homepage row. Do **not** make a thin page "for coverage".

## 2. Gate: evidence

- [ ] Every date, fee, age, count and rule comes from the organisation's own PDF, corrigendum, addendum,
      careers page or the official form it links to. Never from a job portal, news site or Telegram.
- [ ] Page numbers are cited as printed at the foot of the PDF page (state that once on the page).
- [ ] Anything the notice does **not** say (closing time, exam date, unit of a bond period) is written as
      "not stated", never guessed.
- [ ] The row in `recruitments.ts` has `noticeUrl`, `sourcePage`, `checkedOn` and a `changes` entry.
- [ ] Screenshots are new, taken from the official page on the date shown, with numbered highlights.
      Browser tabs, bookmarks and anything personal are cropped out. Nothing on the official page is edited.
- [ ] If you re-used a fact from another page of this site, re-check it in this notice; notices of the same
      organisation differ (fees, edit limits, relaxations).

## 3. Uniqueness rules: what must be different on every page

**The swap test.** For every sentence and heading, ask: *if I replaced the organisation, post, dates and
numbers, would this sentence fit another recruitment page?* If yes, it is template text. Delete it, rewrite it
around something only this notice says, or move it to `/how-we-check-dates/` and link.

Rules:

1. **Headings are written for this notice.** No heading pattern is re-used with a different name.
   Bad: "How to check the X last date yourself" on every page.
   Good: "On ibpsreg.ibps.in: the only place the print date appears" (SBI), "Where the official form shows
   11/12/2026" (Exim).
2. **The answer line under the H1 says what is particular**, not just the date. SBI: print date missing from
   the PDF. Exim: exam the same month as the last date.
3. **The main section is "what is different about this notice"**: 4–8 items, each with a page reference,
   each something a reader would not assume. Name it in your own words for each page.
4. **Sections follow the notice, not a fixed list.** There is no mandatory section order. Leave out any
   section that would only restate the dates. Add sections the notice demands (an extension table, a typing
   rule, a bond, an addendum).
5. **FAQs: 3–6 questions only this notice can answer.** No generic questions ("Do I need to visit a branch?",
   "What time does the form close?" unless the answer is particular). Each answer adds something the page
   body does not already say in the same words.
6. **No boilerplate paragraphs.** How the countdown counts, how age is calculated, how screenshots are made,
   how corrections work, who the tools are for: these live once on `/how-we-check-dates/`. Pages link there.
7. **Each fact appears once on a page.** If the fee is in the at-a-glance table, it is not repeated in the
   "different" list and the FAQ in the same words.
8. **Titles and descriptions are specific.** The title must contain the recruitment's main search phrase
   ("… Last Date 2026"), and the rest should name what this page adds (print date, bond, extension record).
   Do not copy another page's title with the name swapped. Meta descriptions mention two or three facts only
   this page has.
9. **Schema follows the page.** `featureList` lists what this page actually has, in this page's terms.
10. **Variation is real, not cosmetic.** Do not reword the same paragraph with synonyms to pass the check;
    that is still template text to a reader. If there is nothing particular to say in a section, delete the
    section.

## 4. What may be shared, and how to mark it

Shared on purpose (the same on every page, like a weather widget):

| Shared element | Component | Marker |
|---|---|---|
| Countdown and planner | `LastDateCountdown` | `data-shared="tool"` |
| Dates timeline | `KeyDatesTimeline` | `data-shared="tool"` |
| Age check | `AgeOnCutoff` | `data-shared="tool"` |
| At-a-glance frame and source line (rows are page-specific) | `AtAGlance` | `data-shared="source"` |
| Breadcrumb, related listings | `Breadcrumb`, `RelatedLastDates` | `data-shared="nav"` |
| Sources, update log, corrections line | `PageTrail` | `data-shared="trail"` |
| UI hints ("Swipe sideways…") | inline `span` | `data-shared="hint"` |

Rules for shared parts:

- Only UI and navigation may be marked `data-shared`. Never mark a paragraph of explanation as shared to get
  it past the check; move it to `/how-we-check-dates/` instead.
- Shared tools are useful only with page-specific inputs (dates, cut-off, relaxation table). A page whose
  only content is shared tools fails the gate.

## 5. Page anatomy (a starting point, not a template)

Every page needs:

- The page wrapped in an article that the checker can find. `data-names` lists the organisation and post
  names (with Hindi forms) so the checker can swap them out:

  ```tsx
  <article data-unique-scope={`recruitment:${ID}`} data-names="SBI|State Bank of India|Rajbhasha Adhikari|राजभाषा अधिकारी">
  ```
- H1 with the main search phrase, a specific answer line, the countdown.
- At least **three** page-specific sections chosen from the notice, for example: what is different, a data table
  (extension record, posts by category), annotated screenshots, an exam-pattern finding, an after-deadline
  timeline.
- FAQs (3–6), `RelatedLastDates`, `PageTrail` with this page's sources and update log.

Minimum: **250 words of page-specific text** after removing shared parts. There is no maximum, but every
paragraph must pass the swap test.

## 6. Lifecycle: keeping a page alive

| Stage | What to do | Where |
|---|---|---|
| Notice out, before opening | Usually no page. Homepage row once dates are confirmed | `recruitments.ts` |
| Open | Page live, re-check sources at least every 3 days and in the last 48 hours | `checkedOn`, `changes` |
| Extension or corrigendum | Change the date, set `extendedFrom`, link the corrigendum, add a log entry | row + page |
| Closed | Countdown shows the closed panel automatically. Add the print date if still open | page |
| Admit card, exam, result | Add each with the date checked. This is what keeps an old page useful | page section + log |
| Next cycle | New page for the new year; link old ↔ new. Never re-date the old page | both pages |

Never change `checkedOn`, `SITE_CHECKED_AT` or a "last checked" line without actually re-checking. Fake
freshness is a spam signal.

## 7. Automated check: what the build enforces

`scripts/check-unique-pages.mjs` runs after `next build` on every element with `data-unique-scope` (each
recruitment page and the method page). It removes `data-shared` parts, replaces each page's `data-names`,
dates, months and numbers with placeholders, then fails the build when:

- **R1** two pages share a heading or FAQ question;
- **R2** two pages share a paragraph, list item, cell or caption of 8+ words;
- **R3** two pages share a run of 12+ consecutive words anywhere;
- **R4** more than 6% of the shorter page's 8-word sequences appear on the other page.

When it fails, it prints the sentences on both pages. Rewrite them for each notice or move them to the method
page. `UNIQUE_CHECK=warn npm run build` reports without failing; use it only to diagnose, never to deploy.

The check catches copied structure; it cannot judge whether a page is useful. Parts 1–3 are still yours.

## 8. Never do this

- Generate pages in bulk from a feed, spreadsheet or AI prompt with names swapped in.
- Create pages per query variation: "X last date extended", "X last date state-wise", "X apply online last
  date". One recruitment, one page (a Hindi-language version is the one exception, with `hreflang`).
- Copy or paraphrase other job sites.
- Publish a page before reading the notice yourself.
- Add claims of first-hand experience that did not happen, or credentials the author does not hold.
- Add exam dates, cut-offs or "expected" extensions the organisation has not published.
- Change dates or "updated" lines to look fresh.

## Pre-publish checklist (copy into the PR)

```
Gate
- [ ] A: notice read in full today; page numbers cited
- [ ] Two or more of B–H, named: ___ , ___

Evidence
- [ ] Every fact from an official source; gaps written as "not stated"
- [ ] recruitments.ts row: noticeUrl, sourcePage, checkedOn, changes
- [ ] Screenshots new, dated, highlighted, private details cropped

Uniqueness
- [ ] Swap test done on every heading and paragraph
- [ ] "What is different" section with page references
- [ ] 3–6 FAQs only this notice can answer
- [ ] No explanation that belongs on /how-we-check-dates/
- [ ] Title and description name what this page adds
- [ ] npm run build passes the uniqueness check (paste the overlap lines)

Wiring
- [ ] pageUrl set; page added to PAGES in scripts/generate-sitemap.js
- [ ] data-unique-scope and data-names on the <article>
- [ ] Checked on a 360px-wide phone screen

Lifecycle
- [ ] I will update this page after the last date (admit card, exam, result)
```
