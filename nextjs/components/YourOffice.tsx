"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { visitorCountry } from "@/lib/geo";
import { offices, officeForCountry } from "@/lib/data/offices";
import type { Office } from "@/lib/data/types";

/**
 * "You are in Malaysia — this is your office."
 *
 * Maximus has an office in six countries, so a visitor should land on the one
 * that is theirs rather than scrolling a list. Country comes from the
 * browser's time zone, so there is no permission prompt and no network call.
 * Renders nothing for a visitor we cannot place or who has no office near
 * them; the full list below it is unchanged either way.
 */
export function YourOffice({ compact = false }: { compact?: boolean }) {
  const [office, setOffice] = useState<Office | null>(null);

  useEffect(() => {
    setOffice(officeForCountry(visitorCountry()) ?? null);
  }, []);

  if (!office) return null;

  if (compact) {
    return (
      <p className="mx-geochip mx-in !mb-0">
        Your nearest office is <b>{office.area}</b>
        <Link href={`/offices/${office.slug}`} className="mx-chip">
          Open {office.city}
        </Link>
      </p>
    );
  }

  return (
    <div className="rounded-[14px] border border-sky/35 bg-sky-soft p-6 sm:p-7">
      <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-navy">
        Your nearest office
      </p>
      <h2 className="mx-h2-sm mt-2">{office.name}</h2>
      <address className="mt-3 not-italic text-[0.95rem] leading-7 text-ink-soft">
        {office.address}
        <br />
        {office.city} {office.postcode}, {office.country}
      </address>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-[0.93rem]">
        <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="font-semibold text-navy">
          {office.phone}
        </a>
        {office.phone2 ? (
          <a href={`tel:${office.phone2.replace(/\s/g, "")}`} className="font-semibold text-navy">
            {office.phone2}
          </a>
        ) : null}
        <a href={`mailto:${office.email}`} className="font-semibold text-navy">
          {office.email}
        </a>
      </div>
      <p className="mt-3 text-[0.86rem] text-ink-mute">{office.hours}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={`/offices/${office.slug}`}
          className="inline-flex items-center rounded-[10px] bg-navy px-4 py-2.5 text-[0.86rem] font-semibold text-white"
        >
          This office
        </Link>
        <a
          href={`https://www.google.com/maps/search/${encodeURIComponent(office.mapQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-[10px] border border-navy/25 px-4 py-2.5 text-[0.86rem] font-semibold text-navy"
        >
          Directions
        </a>
      </div>
      <p className="mt-4 text-[0.82rem] text-ink-mute">
        {offices.length} offices in {new Set(offices.map((o) => o.country)).size} countries — the
        full list is below.
      </p>
    </div>
  );
}
