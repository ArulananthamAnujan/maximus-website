"use client";

import { useEffect, useState } from "react";
import { visitorCountry } from "@/lib/geo";
import { CURRENCY_BY_COUNTRY, RATES_AS_OF, convert, firstAmount, roughly } from "@/lib/rates";

/**
 * Adds "about X in your currency" beside a cost, for a visitor whose currency
 * is neither the destination's nor BDT.
 *
 * Renders nothing on the server and nothing at all when we cannot place the
 * visitor, when their currency is the one already shown, or when there is no
 * number to convert — so it never leaves a stray label behind.
 */
export function InYourCurrency({
  text,
  from,
  className = "",
}: {
  /** The cost as written, e.g. "CAD 20,000 – 38,000 per year". */
  text: string;
  /** Currency the figure is already in. */
  from: string;
  className?: string;
}) {
  const [out, setOut] = useState<string | null>(null);

  useEffect(() => {
    const cc = visitorCountry();
    if (!cc) return;
    const to = CURRENCY_BY_COUNTRY[cc];
    if (!to || to.toUpperCase() === from.toUpperCase()) return;
    const amount = firstAmount(text);
    if (amount === null) return;
    const converted = convert(amount, from, to);
    if (converted === null) return;
    setOut(roughly(converted, to));
  }, [text, from]);

  if (!out) return null;
  return (
    <span className={`block text-[0.82rem] font-normal text-ink-mute ${className}`}>
      about {out} at the {RATES_AS_OF} rate — indicative, not a quote
    </span>
  );
}
