"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DEST, visitorCountry } from "@/lib/geo";
import { Flag } from "@/components/Flag";

/**
 * "You are browsing from Australia — open the Australia guide."
 *
 * Worked out from the browser's own time zone, so there is no permission
 * prompt, no network call and nothing about the visitor leaves the device.
 * Renders nothing at all unless we publish a guide for where they are, and
 * it can be dismissed.
 */
export function GeoChip() {
  const [cc, setCc] = useState<string | null>(null);
  const [gone, setGone] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setCc(visitorCountry());
    /* One frame later, so the chip fades in rather than appearing mid-read. */
    const t = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(t);
  }, []);

  if (gone || !cc) return null;
  const dest = DEST[cc];
  if (!dest) return null;
  const [name, route, article] = dest;

  return (
    <p className={"mx-geochip" + (shown ? " mx-in" : "")}>
      <Flag code={cc} />
      You are browsing from <b>{article}{name}</b>
      <Link href={route} className="mx-chip">
        Open the {article}{name} guide
      </Link>
      <button type="button" onClick={() => setGone(true)} aria-label="Dismiss">
        ×
      </button>
    </p>
  );
}
