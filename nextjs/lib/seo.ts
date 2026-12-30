import type { Metadata } from "next";
import { SITE_URL, brand } from "./site";

/**
 * Builds the metadata every page needs (plan, p.12 on-page checklist):
 * title tag, meta description, self-referencing canonical, Open Graph and
 * Twitter card tags.
 *
 * Title: keyword first, brand last, aim for 50–60 characters.
 * Description: 140–155 characters including the keyword and a reason to click.
 * `npm run content:check` reports any title or description outside those ranges.
 */
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  noIndex = false,
  publishedTime,
  modifiedTime,
}: {
  /** Without the brand suffix — it is appended here. */
  title: string;
  description: string;
  /** Path with a leading slash, e.g. "/study-in-canada". */
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const fullTitle = `${title} | ${brand.shortName} Education`;
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: brand.name,
      type,
      locale: "en_AU",
      images: [{ url: `${SITE_URL}/og-default.png`, width: 1200, height: 630, alt: brand.name }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/og-default.png`],
    },
  };
}
