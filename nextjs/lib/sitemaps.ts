import { SITE_URL } from "@/lib/site";
import { countries } from "@/lib/data/countries";
import { courses } from "@/lib/data/courses";
import { offices } from "@/lib/data/offices";
import { posts } from "@/lib/data/posts";
import { events } from "@/lib/data/content";

/**
 * Child sitemaps (plan, p.14). One file per content type, listed by
 * /sitemap_index.xml. Only pages that return 200, are indexable and canonical
 * appear here — /thank-you, /api and Course Finder filter URLs are excluded,
 * matching robots.ts. Each URL carries an accurate lastmod.
 */
export type Entry = { loc: string; lastmod: string; changefreq: string; priority: number };

const today = () => new Date().toISOString().slice(0, 10);

export function xml(entries: Entry[]): string {
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries
      .map(
        (e) =>
          `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n` +
          `    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
      )
      .join("\n") +
    `\n</urlset>\n`
  );
}

export function xmlResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}

const STATIC_PAGES: [string, number, string][] = [
  ["/", 1, "weekly"],
  ["/study-abroad", 0.9, "monthly"],
  ["/find-a-course", 0.9, "weekly"],
  ["/book-counseling", 0.9, "monthly"],
  ["/services", 0.7, "monthly"],
  ["/scholarships", 0.8, "monthly"],
  ["/events", 0.7, "weekly"],
  ["/success-stories", 0.6, "monthly"],
  ["/media", 0.6, "monthly"],
  ["/about", 0.6, "yearly"],
  ["/blog", 0.7, "weekly"],
  ["/faq", 0.7, "monthly"],
  ["/contact", 0.6, "yearly"],
  ["/offices", 0.6, "yearly"],
  ["/free-assessment", 0.5, "monthly"],
  ["/privacy-policy", 0.2, "yearly"],
  ["/terms", 0.2, "yearly"],
];

export const pageEntries = (): Entry[] =>
  STATIC_PAGES.map(([path, priority, changefreq]) => ({
    loc: `${SITE_URL}${path === "/" ? "" : path}`,
    lastmod: today(),
    changefreq,
    priority,
  }));

export const countryEntries = (): Entry[] => [
  { loc: `${SITE_URL}/study-in-europe`, lastmod: today(), changefreq: "monthly", priority: 0.9 },
  ...countries.map((c) => ({
    loc: `${SITE_URL}/${c.slug}`,
    lastmod: today(),
    changefreq: "monthly",
    priority: c.slug === "study-in-canada" ? 1 : 0.9,
  })),
];

export const courseEntries = (): Entry[] =>
  courses.map((c) => ({
    loc: `${SITE_URL}/find-a-course/${c.slug}`,
    lastmod: today(),
    changefreq: "monthly",
    priority: 0.6,
  }));

export const eventEntries = (): Entry[] =>
  events.map((e) => ({
    loc: `${SITE_URL}/events/${e.slug}`,
    lastmod: today(),
    changefreq: "weekly",
    priority: 0.5,
  }));

export const postEntries = (): Entry[] =>
  posts.map((p) => ({
    loc: `${SITE_URL}/blog/${p.slug}`,
    lastmod: (p.updated ?? p.published).slice(0, 10),
    changefreq: "monthly",
    priority: 0.7,
  }));

export const officeEntries = (): Entry[] =>
  offices.map((o) => ({
    loc: `${SITE_URL}/offices/${o.slug}`,
    lastmod: today(),
    changefreq: "yearly",
    priority: 0.7,
  }));
