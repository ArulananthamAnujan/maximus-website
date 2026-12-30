"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { countryMenu } from "@/lib/site";

/**
 * App-style bottom tab bar (plan, p.5). The 5 header items move here on
 * mobile, with Book Counseling as the raised centre button and Country
 * opening a bottom sheet of destination cards.
 */
const flags: Record<string, string> = {
  "/study-in-canada": "🇨🇦",
  "/study-in-south-korea": "🇰🇷",
  "/study-in-europe": "🇪🇺",
  "/study-in-australia": "🇦🇺",
  "/study-in-malaysia": "🇲🇾",
  "/study-in-new-zealand": "🇳🇿",
  "/study-in-uk": "🇬🇧",
};

export function MobileTabBar() {
  const pathname = usePathname();
  const [sheet, setSheet] = useState(false);

  useEffect(() => setSheet(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheet]);

  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {sheet ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close destinations"
            onClick={() => setSheet(false)}
            className="absolute inset-0 bg-navy-ink/45 backdrop-blur-[2px]"
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-[20px] bg-white pb-[calc(env(safe-area-inset-bottom)+20px)] pt-3 shadow-[0_-10px_40px_rgba(15,52,81,0.22)]">
            <div className="mx-auto h-1 w-10 rounded-full bg-line" />
            <p className="px-5 pb-1 pt-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-navy">
              Where do you want to study?
            </p>
            <ul className="grid grid-cols-2 gap-2.5 px-5 pt-3">
              {countryMenu.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    data-tap
                    className="flex items-center gap-2.5 rounded-[12px] border border-line bg-white px-3.5 py-3 text-[0.9rem] font-medium text-ink transition-colors active:bg-sky-soft"
                  >
                    <span aria-hidden className="text-[1.15rem]">
                      {flags[c.href] ?? "🌍"}
                    </span>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="px-5 pt-3">
              <Link
                href="/study-abroad"
                data-tap
                className="flex items-center justify-center rounded-[12px] bg-mist px-4 py-3 text-[0.88rem] font-semibold text-navy"
              >
                Compare all destinations
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-[55] border-t border-line bg-white/97 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        <ul className="grid h-[var(--tab-bar-h)] grid-cols-5 items-center">
          <TabLink href="/" label="Home" isActive={active("/")}>
            <path d="M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1h-3.5v-4h-5v4H4a1 1 0 0 1-1-1V9.5Z" />
          </TabLink>

          <li>
            <button
              type="button"
              data-tap
              onClick={() => setSheet(true)}
              aria-expanded={sheet}
              className={`flex w-full flex-col items-center gap-1 py-2 text-[0.64rem] font-medium ${
                pathname.startsWith("/study-") ? "text-navy" : "text-ink-mute"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <circle cx="10" cy="10" r="7" />
                <path d="M3 10h14M10 3a13 13 0 0 1 0 14 13 13 0 0 1 0-14Z" />
              </svg>
              Country
            </button>
          </li>

          <li className="flex justify-center">
            <Link
              href="/book-counseling"
              aria-label="Book Counseling"
              className="-mt-7 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-orange text-white shadow-[0_8px_20px_-6px_rgba(203,98,43,0.7)] active:bg-orange-deep"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <rect x="3" y="4.5" width="14" height="12.5" rx="2" />
                <path d="M3 8.5h14M7 2.5v4M13 2.5v4M7.5 12.5l1.8 1.8 3.2-3.4" />
              </svg>
              <span className="mt-0.5 text-[0.5rem] font-bold uppercase tracking-wider">Book</span>
            </Link>
          </li>

          <TabLink href="/services" label="Service" isActive={active("/services")}>
            <path d="M3 7h14v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7ZM7.5 7V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
          </TabLink>

          <TabLink href="/about" label="About" isActive={active("/about")}>
            <circle cx="10" cy="10" r="7" />
            <path d="M10 9v4.5M10 6.6v.1" />
          </TabLink>
        </ul>
      </nav>
    </>
  );
}

function TabLink({
  href,
  label,
  isActive,
  children,
}: {
  href: string;
  label: string;
  isActive: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        data-tap
        className={`flex flex-col items-center gap-1 py-2 text-[0.64rem] font-medium ${
          isActive ? "text-navy" : "text-ink-mute"
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {children}
        </svg>
        {label}
      </Link>
    </li>
  );
}
