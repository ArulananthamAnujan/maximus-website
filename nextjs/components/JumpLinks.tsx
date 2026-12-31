"use client";

import { useEffect, useState } from "react";

/**
 * "What are you looking for?" jump-link menu on country pages (plan, p.8
 * section 3). It sticks below the header and highlights the section you are
 * reading, so a long page stays navigable on a phone.
 */
export function JumpLinks({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-100px 0px -65% 0px", threshold: 0 },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-16 z-40 border-b border-line bg-white/96 backdrop-blur lg:top-[72px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-7 lg:px-[22px]">
        <p className="sr-only">What are you looking for?</p>
        <div className="rail py-3">
          {items.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              data-tap
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-[0.83rem] font-medium transition-colors ${
                active === i.id
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white text-ink-soft hover:border-sky hover:text-navy"
              }`}
            >
              {i.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
