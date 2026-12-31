"use client";

import { useEffect } from "react";
import { DEST, visitorCountry } from "@/lib/geo";

/**
 * Puts the visitor's own destination first in the bento.
 *
 * The markup order is untouched — the server sends the same HTML to everyone,
 * which keeps the page one thing for a crawler — and only the visual order
 * moves, through the grid's `order`. A visitor in Canada sees Canada as the
 * lead tile; everyone else sees the page as authored.
 */
export function LeadWithYourCountry() {
  useEffect(() => {
    const cc = visitorCountry();
    if (!cc || !DEST[cc]) return;
    const route = DEST[cc][1];
    /* The seven European destinations share one card on the home page, so a
       visitor in Germany leads with Study in Europe rather than nothing. */
    const EUROPE = ["DE", "NL", "FI", "NO", "LT", "HU", "RO"];
    const card =
      document.querySelector<HTMLElement>(`.mx-dcard[href="${route}"]`) ??
      (EUROPE.includes(cc)
        ? document.querySelector<HTMLElement>('.mx-dcard[href="/study-in-europe"]')
        : null);
    if (!card) return;
    const bento = card.parentElement;
    if (!bento) return;
    const first = bento.firstElementChild as HTMLElement | null;
    if (!first) return;
    card.dataset.lead = "true";
    /* Already the lead tile — nothing to move. */
    if (first === card) return;
    /* Swap the two cards' slots rather than only promoting one, so the big
       feature tile is still the first thing in the grid. */
    card.style.order = "-1";
    card.classList.add("mx-feature");
    card.classList.remove("mx-std");
    first.style.order = "0";
    first.classList.remove("mx-feature");
    first.classList.add("mx-std");
  }, []);
  return null;
}
