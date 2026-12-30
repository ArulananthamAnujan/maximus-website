# Maximus Education & Migration — website rebuild

A complete rebuild of **maximuseducation.com.au**, built to the 17-page rebuild plan
in [`docs/Maximus_Website_Rebuild_Plan.pdf`](docs/Maximus_Website_Rebuild_Plan.pdf).

This repository holds two things:

| Folder | What it is | Who it's for |
| --- | --- | --- |
| **`/` (root)** | A self-contained static build of the whole site. Open `index.html` and every page works — no build step, no server. | Anyone who wants to **look at it** |
| **`/nextjs`** | The production Next.js 16 codebase: 126 statically exported routes, TypeScript, Tailwind v4. | Whoever **ships it** |

---

## Look at it

**Live preview:** _(enable GitHub Pages → Settings → Pages → Deploy from branch → `main` / root)_

Or locally — no install needed:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Navigation uses hash routes, so every page is reachable from one file:
`#study-in-canada`, `#find-a-course`, `#study-in-europe`, `#office-banani-dhaka`, and so on.

---

## What's built

**26 page types, 122 routes.**

### Destinations
- **Study Abroad hub** — all 13 destinations, plus a comparison table of work rights, post-study stay and tuition
- **13 destination guides**, each carrying the full **22 sections** specified on p.8 of the plan:
  overview · three reasons · education system · country facts · weather · popular subjects ·
  top universities · tuition · cost of living · visa process · documents · proof of funds ·
  intakes · English requirement · scholarships · work rights · job sectors · cities ·
  student life · courses · FAQ · next step
  <br>Canada · South Korea · Australia · Malaysia · New Zealand · UK · Germany · Netherlands ·
  Finland · Norway · Lithuania · Hungary · Romania
- **Study in Europe hub** — the **14 sections** from p.9, comparing the seven European destinations

### Courses
- **Course finder** — live filtering across 80 courses by search, destination, level, subject and scholarship, with four sort orders
- **80 course detail pages** — entry requirement, English requirement, intakes, indicative tuition, work rights

### Company & editorial
Services · Scholarships · Events · Success Stories · Media & Press · About ·
Blog + 4 article pages · FAQ · Book Counseling · Free Assessment · Contact ·
Offices + 4 office pages · Privacy Policy · Terms · Thank-you · custom 404

### Technical
A **Technical Blueprint** page (`#technical`) documenting pp.11–17 of the plan:
robots.txt, sitemap, llms.txt, schema by page type, the 301 redirect map,
the on-page checklist, the E-E-A-T article template and the performance budget.

---

## Design

Palette and type come from the plan (p.3) and from the brand mark:

| | |
| --- | --- |
| Dark blue | `#1C5A8C` |
| Light blue | `#2B9AD3` |
| Orange | `#E68A24` |
| Burnt orange | `#CB622B` |

Photography-led, as the previous site was: full-bleed photographic heroes, a bento grid of
destinations, scroll reveals, counting statistics, a scrolling partner-logo marquee and an
app-style mobile tab bar. Every photograph and all 16 partner logos are the company's own,
pulled from the existing site.

---

## Structured data

Each page emits its own JSON-LD:

| Page type | Schema |
| --- | --- |
| Every page | `Organization`, `WebSite`, `WebPage`, `BreadcrumbList` |
| Destination guide | `FAQPage` |
| Course detail | `Course` |
| Office | `LocalBusiness` (address, geo, hours, phone) |
| Events | `Event` |
| Blog article | `BlogPosting` (author, reviewer, published, modified) |
| FAQ | `FAQPage` |

---

## Before launch — read this

Content that must be replaced or verified is **marked in the pages themselves**, not hidden
in a backlog:

- Every figure that can go stale (tuition, living costs, funds thresholds, work-hour limits,
  processing times, rankings) carries its **source, year and a `verify before launch` flag**.
- Office addresses, phone numbers, emails and counselor names are **placeholders** and are
  labelled as such on screen.
- Media coverage items are placeholders pending the real headlines.
- Testimonials are marked where paraphrased; publish only what a student has consented to in writing.

The Next.js build ships a checker for this:

```bash
cd nextjs
npm install
npm run content:check   # lists unverified figures, placeholder rows, title/description length issues
npm run build           # static export, 126 routes
```

---

## Verification run on this build

- All **122 routes** walked in a headless browser — zero console errors, zero failed requests
- Exactly **one `<h1>`** per page; no duplicate element IDs
- Course finder filters verified end to end (80 → 10 Canada → 6 with scholarships → reset 80)
- Lead forms validate, honeypot-protected, and route to the thank-you page
- Titles 50–60 characters and descriptions 140–155 characters across the Next.js build
- Reviewed at 1440px and at 390px
