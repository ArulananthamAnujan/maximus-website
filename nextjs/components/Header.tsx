"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { headerNav } from "@/lib/site";

/**
 * Desktop header: 5 items only (plan, p.4).
 * On mobile the header shrinks to the logo and navigation moves to the
 * bottom tab bar, so this bar carries no menu below lg.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "border-line shadow-[0_1px_12px_rgba(15,52,81,0.07)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-7 lg:h-[72px] lg:px-[22px]">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {headerNav.map((item) =>
            item.dropdown ? (
              <div key={item.label} className="relative" ref={wrapRef}>
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  aria-expanded={open}
                  aria-haspopup="true"
                  className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[0.93rem] font-medium transition-colors ${
                    isActive("/study-") || isActive(item.href)
                      ? "text-navy"
                      : "text-ink-soft hover:text-navy"
                  }`}
                >
                  {item.label}
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    aria-hidden
                    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                  >
                    <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {open ? (
                  <div className="absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-[12px] border border-line bg-white py-1.5 shadow-[var(--shadow-lift)]">
                    {item.dropdown.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block px-4 py-2.5 text-[0.9rem] text-ink-soft transition-colors hover:bg-sky-soft hover:text-navy"
                      >
                        {c.label}
                      </Link>
                    ))}
                    <div className="mt-1 border-t border-line pt-1">
                      <Link
                        href="/study-abroad"
                        className="block px-4 py-2.5 text-[0.86rem] font-semibold text-navy transition-colors hover:bg-sky-soft"
                      >
                        All destinations
                      </Link>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-[0.93rem] font-medium transition-colors ${
                  isActive(item.href) ? "text-navy" : "text-ink-soft hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}

          <Link
            href="/book-counseling"
            className="ml-3 rounded-[10px] bg-orange px-5 py-2.5 text-[0.92rem] font-semibold text-white transition-colors hover:bg-orange-deep"
          >
            Book Counseling
          </Link>
        </nav>
      </div>
    </header>
  );
}
