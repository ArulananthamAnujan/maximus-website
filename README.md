# Maximus Education & Migration — website rebuild

A complete rebuild of **maximuseducation.com.au**, built to the 17-page rebuild plan
in [`docs/Maximus_Website_Rebuild_Plan.pdf`](docs/Maximus_Website_Rebuild_Plan.pdf).

This repository holds two things:

| Folder | What it is | Who it's for |
| --- | --- | --- |
| **`/nextjs`** | **The site.** Next.js 16, 140 statically generated routes, TypeScript, Tailwind v4. This is what Netlify deploys. | Whoever **ships it** |
| **`/` (root)** | A single-file review build: the whole site as one hash-routed page, no build step, no server. A design reference only — it has no real URLs. | Anyone who wants to **flip through it** |

---

## Look at it

**Deployed by Netlify** from `/nextjs` on every push to `main` — see `netlify.toml`.

Run the real site locally:

```bash
cd nextjs && npm install && npm run build && npm start
# open http://localhost:3000
```

Or flip through the review build, which needs nothing installed:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

> The review build used to be what Netlify deployed. It looked right but served
> one page, so all 121 URLs in the sitemaps returned 404 — on a plan this
> dependent on search, that was the whole game. Netlify now builds `/nextjs`.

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
A **Technical Blueprint** page (`#technical`) documenting pp.11–17, and the files
themselves, live in both builds:

| File | What it is |
| --- | --- |
| `robots.txt` | Crawl rules including explicit allows for GPTBot, Google-Extended, PerplexityBot and ClaudeBot (plan p.13) |
| `sitemap_index.xml` | Sitemap index listing six child sitemaps |
| `page-` `country-` `course-` `event-` `post-` `office-sitemap.xml` | 125 URLs with accurate lastmod. Thank-you and filter URLs excluded |
| `llms.txt` | Plain-language site map for AI tools (plan p.15) |
| `manifest.webmanifest` + icons | Add to Home Screen, so the site installs like an app (plan p.5) |

---

## Design

Palette, type and card radius come from plan p.3:

| Role | Value |
| --- | --- |
| Primary | `#1C5A8C` |
| Secondary | `#2B9AD3` |
| Accent / CTA | `#E68A24` |
| Accent 2 | `#CB622B` |
| Text | `#222222` |
| Alternate section background | `#F5F7FA` |
| Card radius | 12px |

**Fonts.** The plan asks for **General Sans + Hind Siliguri** (p.11). General Sans
is a Fontshare font whose files are not redistributable here, so both builds use
**Figtree** with Hind Siliguri for Bangla, loaded from Google Fonts. The Next.js
build previously declared `@font-face` for a self-hosted General Sans whose
`.woff2` files were never added, so every request for them 404'd and the site
silently fell back to the system UI font. To self-host properly: drop the files
into `nextjs/public/fonts`, restore the `@font-face` rules in `globals.css` and
remove the Google Fonts `<link>` in `app/layout.tsx`.

**Flags** are drawn as SVG (`nextjs/lib/flags.ts`), not emoji: emoji flags fall
back to bare letter pairs — "CA", "KR" — on Windows and several Android builds.
None of the art uses an SVG id, because duplicate ids made every copy of a flag
resolve to the first one in the document and rendered the UK, Australia and New
Zealand badges blank.

**Photography** is served from `nextjs/public/img`. It used to be hot-linked
from `cms.maximuseducation.com.au`, which put every image on a second host,
outside this site's caching and deploys.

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

## Checked against the plan, section by section

Every numbered section in the plan was checked against the build, not assumed.

**Country pages — all 22 sections of p.8**, in order: hero with the plan's H1
("Study in [Country]: Fees, Intakes, Universities, Jobs") · trust bar · jump-link
menu · why study here · key facts in three tabs (Education / Country Stats /
Weather) · mid-page counseling form · our services for that country · popular
courses linking into the pre-filtered finder · course search widget · top
universities with ranking year · cost of studying in local currency **and BDT** ·
visa process with documents and funds · intakes · scholarships · jobs after
graduation · top student cities · student life · country-tagged events ·
testimonials · why Maximus · CTA repeat · **10–12 FAQs** with schema. European
country pages also carry "Explore Other European Countries".

**Europe hub — all 14 sections of p.9**, including the per-country jump menu, the
full seven-column comparison table, a section per country with "View Full
Details", and 12 FAQs.

**Course Finder — p.10**: keyword, destination, study level, subject, intake
month, tuition range, English test and scholarship filters; relevance / tuition /
next intake / duration / A–Z sorts; result cards with university mark, country
flag, next intake and both **Enquire Now** and **Free Counseling** buttons; a
"Scholarships for you" side box; and a course detail page whose enquiry form is
pre-filled with the course name.

**Navigation — p.4**: the header is the plan's five items exactly (Home · Country
dropdown · Service · About · orange Book Counseling). The mobile tab bar, bottom
sheet and PWA install are as p.5 describes.

### Automated verification

- All **122 routes** walked in a headless browser — zero console errors, zero failed requests
- Exactly **one `<h1>`** per page; no duplicate element IDs
- **FAQ count checked on every country page** — all land in the plan's 10–12 range, no duplicates
- Course finder filters verified end to end (80 → 22 under budget → 1 no-IELTS → reset 80)
- Lead forms validate, honeypot-protected, and route to the thank-you page
- Next.js build: 126 routes, typecheck clean, `/study-in-newzealand` 301s to the corrected slug
- All six child sitemaps and the index verified to return 200 with 125 URLs between them
- Titles 50–60 characters and descriptions 140–155 characters (`npm run content:check`: 0 issues)
- Reviewed at 1440px and at 390px

### Checked against the plan

Every run below is a script in `checks/` against the production build:

| Plan | Checks | Result |
| --- | --- | --- |
| pp.4-5 Navigation, footer, mobile tab bar, PWA | 43 | pass |
| p.7 Home page, 14 sections | 36 | pass |
| p.8 Country template, 22 sections × 13 pages | 351 | pass |
| pp.9-11 Europe hub, Course Finder, key pages | 114 | pass |
| pp.12-15 On-page SEO, schema, robots, sitemaps | 304 | 303 pass, 1 deliberate |
| pp.11,15,17 Technical must-haves | 31 | pass |

### Known deviations

| Plan item | Status |
| --- | --- |
| General Sans font | Substituted with Figtree in both builds — see Design above |
| Breadcrumbs on /free-assessment | Left off on purpose. p.12 asks for breadcrumbs on inner pages; p.11 says this ad landing page carries no main menu so visitors stay on the form. The page-specific instruction wins |
| BDT tuition figures | Converted at a dated, clearly flagged indicative rate. Set the real rate before launch |
| Google reviews on office pages | Placeholder block; connect each office's Google Business Profile |
| Office, team and media details | Placeholders, labelled on screen |
| GA4, GTM, Meta Pixel, CRM lead routing | Not wired — add the real IDs and endpoint at launch |
