# Maximus Education & Migration — website rebuild

A custom Next.js build of maximuseducation.com.au, written to the
*Website Rebuild Plan* (Esteyak Hasan, Digital Marketing Manager).
Next.js App Router + React + Tailwind + Framer Motion. Not WordPress.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run content:check   # pre-launch content and SEO report
```

Node 20 or later.

---

## What is here

126 routes build as static HTML. Nothing needs a database to run.

| Area | Route | Notes |
|---|---|---|
| Home | `/` | All 14 sections from plan p.7, plus a three-card "quick routes" strip under the hero (see "Design devices") |
| Destinations hub | `/study-abroad` | Comparison table of all 13 countries |
| Country pages | `/study-in-canada` … `/study-in-romania` | 13 pages, one shared 22-section template |
| Europe hub | `/study-in-europe` | 14 sections, comparison table, links to the 7 country pages |
| Course Finder | `/find-a-course` | Search, 7 filters, 3 sort orders |
| Course detail | `/find-a-course/[slug]` | 80 courses, enquiry form pre-filled with the course |
| Offices | `/offices`, `/offices/[office]` | AHZ-style page per office with LocalBusiness schema |
| Blog | `/blog`, `/blog/[slug]` | E-E-A-T template: author, reviewer, quick answer, TOC, tip, FAQ, sources |
| Other | `/services` `/scholarships` `/events` `/success-stories` `/media` `/about` `/faq` `/book-counseling` `/contact` `/free-assessment` `/privacy-policy` `/terms` `/thank-you` | |
| Generated | `/robots.txt` `/sitemap.xml` `/manifest.webmanifest` `/llms.txt` | |

### Folder layout

```
app/                 routes, one folder per URL
  api/lead/          form endpoint for every form on the site
  robots.ts          generated robots.txt
  sitemap.ts         generated sitemap
  manifest.ts        PWA manifest
components/          shared UI; CountryPage.tsx is the 22-section template
lib/
  site.ts            brand facts, navigation, contact details — edit once, changes everywhere
  seo.ts             title / description / canonical / Open Graph builder
  data/
    types.ts         content types, including the Fact type that carries year + source
    countries/       one file per country
    courses.ts       seed course catalogue (one line per course)
    offices.ts       office details
    content.ts       services, events, stories, media, authors, scholarships, site FAQs
    posts.ts         blog posts
public/              icons, llms.txt, fonts folder, og image
scripts/
  content-check.mjs  pre-launch report
```

---

## Design devices taken from the current site

The rebuild follows the plan's page structure, but the visual treatment comes
from maximuseducation.com.au, because that is the look to keep:

- **Full-bleed photographic hero** with a left-to-right dark scrim behind the
  headline, on the home page, every country page, the Europe hub and the main
  inner pages — not a flat colour block.
- **Three promo cards overlapping the hero** (`app/page.tsx`, the "quick
  routes" section). This is the device from the current home page. It is not
  one of the plan's numbered sections; delete that `<section>` to follow the
  plan exactly.
- **Photograph behind the counseling CTA band**, with an orange wash over it.
- **Flag emblem overlapping the destination photograph**, using the CMS flag
  graphic where one exists and the emoji flag otherwise, so every card gets the
  same treatment (`CountryEmblem` in `components/Photo.tsx`).
- **Row of four photographs** under the About block on the home page, and again
  as the gallery on `/about`.
- **Testimonials with avatars** rather than photo cards.
- **Partner logo grid** of the real 16 logos.
- **About page**: four-photo gallery, Mission / Vision / Goal cards each with
  their image, and the Director's welcome with his portrait.

Every photograph and flag graphic falls back to the branded gradient or the
emoji flag if it fails to load, so a page never shows a broken image.

---

## Before launch — the replace list

`npm run content:check` prints all of this with file and line numbers.

**1. Figures not yet verified (130).** Every fee, living cost, proof-of-funds
amount, processing time and ranking is stored as a `Fact` carrying the year
and the official body it must be checked against, with `verified: false`
until a counselor confirms it. The plan is explicit that no number goes live
unchecked, and that competitor numbers are not to be copied. The check script
groups them by source so one person can work through IRCC, then the Home
Office, then DAAD, and so on. Flip `verified: true` as each is confirmed.

**2. Placeholder rows (12).**
- `lib/data/offices.ts` — all four office addresses, phone numbers, emails and
  team members are invented. Replace them and link each office to its Google
  Business Profile.
- `lib/data/content.ts` — four success stories, three media items, one press
  release and three counselor bios are samples. Success stories carry a
  `consent: true` field because Review schema requires real, consenting
  students; do not publish a story without written consent on file.

**3. Brand assets.**
- `/public/logo.svg` and `components/Logo.tsx` hold a placeholder wordmark.
  Drop in the real `logo.svg` and `logo-white.svg` and swap the markup for
  `next/image`.
- `/public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`,
  `app/icon.png`, `app/apple-icon.png` are generated placeholders.
- `/public/og-default.png` is a generated social card.

**4. Fonts.** General Sans and Hind Siliguri are declared in
`app/globals.css` with `font-display: swap`. Download the `.woff2` files and
put them in `/public/fonts/`:
```
GeneralSans-Variable.woff2
HindSiliguri-Regular.woff2
HindSiliguri-SemiBold.woff2
```
Until they are there the site falls back to the system UI font — nothing
breaks, and nothing blocks first paint. Ship only the weights you use.

**5. Photography — now wired to your existing photos.** The build is
photography-led, matching the current site. `lib/data/images.ts` points at the
photographs already on `cms.maximuseducation.com.au`: the hero shot, the
call-to-action background, the Australia / Malaysia / UK destination photos,
the four mission photos, the About gallery, the Mission / Vision / Goal cards,
the Director's portrait, the five student avatars and the 16 partner logos.
`next.config.ts` allows that host, so this site's own `next/image` optimizes
them.

Two decisions still to make:
- **Where the files live.** Hotlinking the CMS works, but it ties the new site
  to the old server. Moving the files into `/public/img/` (or a CDN) removes
  that dependency. Either way, keep them under 150KB each in WebP or AVIF.
- **Country photographs.** Only Australia, Malaysia and the UK have real
  photos today. The other ten country cards and heroes fall back to a stable
  pick from the people photographs. Add a file to `img.country` in
  `lib/data/images.ts` as each new country photo is shot and it takes over
  automatically, everywhere that country appears.

Every photograph sits on top of the branded gradient, so a slow or missing
image degrades to something intentional rather than a blank box.

**6. Student testimonials.** The five students on the current site are in
`lib/data/content.ts` with their real names, universities and avatars. The
`quote` line on each is an outcome summary we wrote, not the student's words,
and renders without quotation marks (`paraphrase: true`). Paste each student's
own wording from the CMS and set `paraphrase: false` so it renders as a
quotation. Review schema needs their written consent on file.

**7. Legal pages.** `/privacy-policy` and `/terms` are drafts with a visible
warning banner. Have a lawyer review both before launch; Google Ads and Meta
Ads both require an accurate published privacy policy.

---

## Environment variables

Create `.env.local`:

```bash
# Where form submissions are forwarded (CRM webhook, Zapier, Google Apps Script…)
LEAD_WEBHOOK_URL=

# Analytics — leave blank and nothing is injected
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_META_PIXEL_ID=
```

Without `LEAD_WEBHOOK_URL` the lead endpoint still returns success and logs the
submission to the server, so nothing is lost during staging. Wire the CRM
before you spend on ads.

---

## SEO: what is already wired

- **One H1 per page**, keyword first, no skipped heading levels. Logos, buttons,
  card titles and footer headings are plain text, not headings.
- **Title tags 50–60 characters, descriptions 140–155**, keyword first and brand
  last. `npm run content:check` fails loudly on any page outside those ranges
  and on duplicates.
- **Self-referencing canonical** on every page, via `lib/seo.ts`.
- **Open Graph and Twitter cards** on every page.
- **Breadcrumbs** on every inner page, with BreadcrumbList schema. European
  country pages use `Home › Study in Europe › [Country]`.
- **Schema**: Organization + WebSite sitewide; WebPage + FAQPage on country
  pages; LocalBusiness on office pages; Course on course pages; Event on
  events; BlogPosting with `author` and `reviewedBy` on posts; NewsArticle on
  press releases.
- **robots.txt** allows GPTBot, Google-Extended, PerplexityBot, ClaudeBot,
  CCBot and Applebot-Extended for AEO/GEO, and blocks `/admin/`,
  `/thank-you/`, `/api/` and Course Finder filter URLs. Individual course
  pages stay indexable.
- **sitemap.xml** generated from the content on every build, with accurate
  `lastmod`. Thank-you and filter URLs excluded. Next serves it at
  `/sitemap.xml`; if you want the `/sitemap_index.xml` name from the plan, add
  a rewrite in `next.config.ts` — Search Console accepts either.
- **llms.txt** at the root listing every key page for AI tools.
- **301 redirects** from the old URL structure (`/destinations/australia`,
  `/for-students/courses`, `/about-us`, `/contact-us`, `/news-events` …) are in
  `next.config.ts`. Add any others from a Search Console export before launch.
- **Custom 404** with destination links and a Book Counseling button.
- **FAQPage schema** on country pages, the Europe hub, office pages, the FAQ
  page and every blog post.

### Still to do on SEO

- Add `hreflang` (`en-BD`, `bn-BD`) when the Bangla pages ship — plan calls
  this a later phase.
- Connect Google Search Console, Bing Webmaster Tools and GA4 before launch and
  submit the sitemap.
- Pull the old URL list from Search Console and extend the redirect table.

---

## Performance

The plan's budget is 90+ mobile PageSpeed, LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1,
page weight under 1.5MB. What the build does about it:

- Every page except `/api/lead` is static HTML.
- No image files ship at all yet — the `Photo` placeholder is CSS. When you add
  real photos, use `next/image` with `sizes`, and keep each under 150KB in
  WebP or AVIF, lazy below the fold. `next.config.ts` already sets AVIF/WebP
  and sensible device sizes.
- No icon library, no UI framework, no carousel library. Icons are inline SVG;
  the horizontal carousels are CSS scroll-snap.
- Framer Motion is used for one fade-and-lift of 8px that runs on scroll into
  view. The element occupies its final space from the first frame, so it adds
  no layout shift, and `useReducedMotion` turns it off entirely for anyone who
  has asked for reduced motion.
- GTM, GA4 and the Meta Pixel load `afterInteractive`, so they never block
  first paint.
- Fonts are self-hosted with `font-display: swap`.

Run PageSpeed Insights against the deployed URL, not localhost, and test on
mobile first.

---

## Mobile

The header shrinks to the logo and navigation moves to a fixed bottom tab bar:
Home, Country, the raised orange Book Counseling button, Service, About.
Country opens a bottom sheet with the seven destination cards. Every tap target
is at least 44px. Country page section menus are sticky and horizontally
swipeable. A PWA manifest and icons are in place, so the site can be added to
the Home Screen and opens without browser chrome.

---

## How to change content

Most edits need no component changes.

- **Brand facts, navigation, contact details, social links** → `lib/site.ts`.
- **A country** → `lib/data/countries/<country>.ts`. The 22-section template
  reads everything from that file. Four extra FAQs are generated from the
  country's own cost, visa and intake data, so the FAQ answers can never
  contradict the figures above them.
- **Add a country** → copy an existing country file, add it to
  `lib/data/countries/index.ts`, and create `app/study-in-<slug>/page.tsx` by
  copying any existing one. The sitemap, footer, comparison tables and Course
  Finder filters all pick it up automatically.
- **A course** → one line in the `rows` array in `lib/data/courses.ts`.
- **Events, services, scholarships, media, team, site FAQs** →
  `lib/data/content.ts`.
- **A blog post** → `lib/data/posts.ts`, following the existing shape.

When the team is ready to manage this from an admin panel rather than files,
the data layer is already the shape an API would return — each `lib/data`
module can be swapped for a fetch without touching a single component.

---

## Deployment

Any Node host that runs Next.js 16: Vercel, a VPS with PM2 behind nginx,
or a Plesk Node.js app.

```bash
npm ci
npm run build
npm start          # defaults to port 3000
```

Put Cloudflare or another CDN in front of it, serve over HTTPS only, and 301
the `www` host to the apex. The site reads its own canonical host from
`SITE_URL` in `lib/site.ts` — change that one constant if you stage on a
different domain, or the canonicals and sitemap will point at production.
