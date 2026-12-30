import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { countries } from "@/lib/data/countries";
import { courses } from "@/lib/data/courses";
import { offices } from "@/lib/data/offices";
import { posts } from "@/lib/data/posts";

/**
 * Generated from the site's own content on every build (plan, p.14).
 *
 * Only pages that return 200, are indexable and canonical appear here.
 * /thank-you, /api and Course Finder filter URLs are excluded, matching
 * robots.ts.
 *
 * Next serves this at /sitemap.xml. If you prefer the /sitemap_index.xml
 * naming from the plan, add a rewrite in next.config.ts — the content is the
 * same, and Search Console accepts either.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/study-abroad", priority: 0.9, freq: "monthly" },
    { path: "/study-in-europe", priority: 0.9, freq: "monthly" },
    { path: "/find-a-course", priority: 0.9, freq: "weekly" },
    { path: "/book-counseling", priority: 0.9, freq: "monthly" },
    { path: "/services", priority: 0.7, freq: "monthly" },
    { path: "/scholarships", priority: 0.8, freq: "monthly" },
    { path: "/events", priority: 0.7, freq: "weekly" },
    { path: "/success-stories", priority: 0.6, freq: "monthly" },
    { path: "/media", priority: 0.6, freq: "monthly" },
    { path: "/about", priority: 0.6, freq: "yearly" },
    { path: "/blog", priority: 0.7, freq: "weekly" },
    { path: "/faq", priority: 0.7, freq: "monthly" },
    { path: "/contact", priority: 0.6, freq: "yearly" },
    { path: "/offices", priority: 0.6, freq: "yearly" },
    { path: "/free-assessment", priority: 0.5, freq: "monthly" },
    { path: "/privacy-policy", priority: 0.2, freq: "yearly" },
    { path: "/terms", priority: 0.2, freq: "yearly" },
  ];

  return [
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
      lastModified: now,
      changeFrequency: p.freq,
      priority: p.priority,
    })),
    ...countries.map((c) => ({
      url: `${SITE_URL}/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: c.slug === "study-in-canada" ? 1 : 0.9,
    })),
    ...courses.map((c) => ({
      url: `${SITE_URL}/find-a-course/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...offices.map((o) => ({
      url: `${SITE_URL}/offices/${o.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updated),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
