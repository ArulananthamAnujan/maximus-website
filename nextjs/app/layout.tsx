import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { MobileTabBar } from "@/components/MobileTabBar";
import { Footer } from "@/components/Footer";
import { JsonLd, organizationSchema, webSiteSchema } from "@/components/Schema";
import { Analytics } from "@/components/Analytics";
import Intro from "@/components/Intro";
import { SITE_URL, brand } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Study Abroad Consultant in Bangladesh | Maximus Education",
    template: "%s",
  },
  description:
    "Free counseling for study in Canada, South Korea, Europe, Australia, Malaysia, New Zealand and the UK. Since 2014, with 3,100 visa successes.",
  applicationName: brand.name,
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: brand.shortName, statusBarStyle: "default" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#1C5A8C",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Decides before first paint whether the opening plays, so a
            returning visitor never sees it flash and a page with slow or
            disabled JavaScript is never covered by it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!sessionStorage.getItem('mx-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem('mx-intro','1');document.documentElement.className+=' mx-intro';document.addEventListener('DOMContentLoaded',function(){document.body.classList.add('intro-on')})}}catch(e){}",
          }}
        />
      </head>
      <body>
        <Intro />
        <JsonLd data={[organizationSchema(), webSiteSchema()]} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileTabBar />
        <Analytics />
      </body>
    </html>
  );
}
