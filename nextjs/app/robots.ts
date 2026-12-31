import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * robots.txt (plan, p.13). Search engines and the AI crawlers that matter for
 * AEO and GEO are allowed; admin, thank-you and Course Finder filter URLs are
 * blocked so thousands of filter combinations never get indexed. Individual
 * course pages stay indexable.
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/admin/", "/thank-you/", "/search/", "/*?q=", "/*?filter=", "/api/"];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "anthropic-ai", allow: "/" },
      { userAgent: "CCBot", allow: "/" },
      { userAgent: "Applebot-Extended", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap_index.xml`,
    host: SITE_URL,
  };
}
