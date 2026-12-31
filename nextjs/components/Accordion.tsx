"use client";

import { useState } from "react";
import type { Faq } from "@/lib/data/types";

/**
 * FAQ list. Answers stay in the DOM so answer engines and crawlers read them
 * whether or not the item is open (plan, p.13).
 */
export function Accordion({ items, defaultOpen = 0 }: { items: Faq[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q}>
            <h3>
              <button
                type="button"
                data-tap
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-5 py-4 pr-1 text-left"
              >
                <span className="min-w-0 text-[0.98rem] font-medium leading-6 text-ink">{item.q}</span>
                <span
                  aria-hidden
                  className={`mt-0.5 shrink-0 text-navy transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M9 4v10M4 9h10" />
                  </svg>
                </span>
              </button>
            </h3>
            <div className={`grid transition-all duration-200 ${isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl pr-8 text-[0.93rem] leading-7 text-ink-soft">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
