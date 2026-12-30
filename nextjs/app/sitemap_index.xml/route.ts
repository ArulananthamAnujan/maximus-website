import { SITE_URL } from "@/lib/site";

/**
 * Sitemap index (plan, p.13–14).
 *
 * `generateSitemaps` in app/sitemap.ts emits the child sitemaps at
 * /sitemap/<id>.xml; next.config.ts rewrites those onto the plan's filenames.
 * This route serves the index itself at the filename the plan names, listing
 * the children by those same public filenames.
 */
export const dynamic = "force-static";

const CHILDREN = [
  "page-sitemap.xml",
  "country-sitemap.xml",
  "course-sitemap.xml",
  "event-sitemap.xml",
  "post-sitemap.xml",
  "office-sitemap.xml",
];

export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    CHILDREN.map(
      (c) => `  <sitemap>\n    <loc>${SITE_URL}/${c}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`,
    ).join("\n") +
    `\n</sitemapindex>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
