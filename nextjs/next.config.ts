import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [48, 64, 96, 128, 180, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "cms.maximuseducation.com.au" },
    ],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },

  // 301s from the old site structure to the new URLs (plan, p.15).
  // statusCode: 301 rather than permanent: true, which Next serves as a 308 —
  // the plan asks for 301 and some older crawlers still treat the two
  // differently. Extend this table from a Search Console URL export.
  async redirects() {
    return [
      { source: "/destinations/australia", destination: "/study-in-australia", statusCode: 301 },
      { source: "/destinations/malaysia", destination: "/study-in-malaysia", statusCode: 301 },
      { source: "/destinations/united-kingdom", destination: "/study-in-uk", statusCode: 301 },
      { source: "/destinations/:slug", destination: "/study-abroad", statusCode: 301 },
      { source: "/for-students/courses", destination: "/find-a-course", statusCode: 301 },
      { source: "/for-students/universities", destination: "/find-a-course", statusCode: 301 },
      { source: "/for-students/schools", destination: "/find-a-course", statusCode: 301 },
      { source: "/for-students/:slug*", destination: "/services", statusCode: 301 },
      { source: "/ielts-pte", destination: "/services", statusCode: 301 },
      { source: "/migration", destination: "/services", statusCode: 301 },
      { source: "/about-us", destination: "/about", statusCode: 301 },
      { source: "/contact-us", destination: "/contact", statusCode: 301 },
      { source: "/news-events", destination: "/blog", statusCode: 301 },
      { source: "/news-and-events", destination: "/blog", statusCode: 301 },
      { source: "/privacy", destination: "/privacy-policy", statusCode: 301 },
      // the slug was corrected to match the plan's URL table (p.6)
      { source: "/study-in-newzealand", destination: "/study-in-new-zealand", statusCode: 301 },
    ];
  },
};

export default nextConfig;
