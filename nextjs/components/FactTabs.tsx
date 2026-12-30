"use client";

import { useState } from "react";
import type { Fact } from "@/lib/data/types";
import { SourceNote } from "./ui";

/**
 * "Key Facts to Study in [Country]" — three tabs: Education, Country Stats,
 * Weather (plan, p.8 section 5). Every figure carries its year and source.
 */
export function FactTabs({
  groups,
}: {
  groups: { label: string; facts: Fact[] }[];
}) {
  const [tab, setTab] = useState(0);

  return (
    <div className="mt-7 overflow-hidden rounded-[12px] border border-line bg-white shadow-[var(--shadow-card)]">
      <div className="flex border-b border-line" role="tablist">
        {groups.map((g, i) => (
          <button
            key={g.label}
            role="tab"
            type="button"
            data-tap
            aria-selected={tab === i}
            onClick={() => setTab(i)}
            className={`flex-1 px-4 py-3.5 text-[0.86rem] font-semibold transition-colors ${
              tab === i
                ? "border-b-2 border-orange bg-orange-soft/40 text-navy"
                : "border-b-2 border-transparent text-ink-mute hover:text-navy"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <dl className="divide-y divide-line">
        {groups[tab].facts.map((f) => (
          <div key={f.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-6">
            <dt className="text-[0.84rem] font-semibold text-ink-mute">{f.label}</dt>
            <dd className="text-[0.94rem] leading-6 text-ink">
              {f.value}
              <SourceNote year={f.year} source={f.source} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
