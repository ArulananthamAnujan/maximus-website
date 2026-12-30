import type { MetadataRoute } from "next";
import { brand } from "@/lib/site";

/** PWA manifest so the site can be added to the Home Screen (plan, p.5). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: brand.shortName,
    description:
      "Study abroad counseling from Bangladesh for Canada, South Korea, Europe, Australia, Malaysia, New Zealand and the UK.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#1C5A8C",
    lang: "en",
    categories: ["education"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Book Counseling", url: "/book-counseling" },
      { name: "Course Finder", url: "/find-a-course" },
    ],
  };
}
