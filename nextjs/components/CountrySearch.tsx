"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { subjects } from "@/lib/data/courses";
import { STUDY_LEVELS } from "@/lib/data/types";

/** "Find Your Course in [Country]" — study level + subject (plan, p.8 section 9). */
export function CountrySearch({ countrySlug, countryName }: { countrySlug: string; countryName: string }) {
  const router = useRouter();
  const [level, setLevel] = useState("");
  const [subject, setSubject] = useState("");

  function go(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({ country: countrySlug });
    if (level) params.set("level", level);
    if (subject) params.set("subject", subject);
    router.push(`/find-a-course?${params}`);
  }

  const sel =
    "w-full appearance-none rounded-[10px] border border-line bg-white px-3.5 py-3 text-[0.9rem] text-ink outline-none focus:border-sky";

  return (
    <form onSubmit={go} className="mt-7 grid gap-2.5 rounded-[14px] border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:grid-cols-[1fr_1fr_auto]">
      <label className="sr-only" htmlFor="cs-level">Study level</label>
      <select id="cs-level" className={sel} value={level} onChange={(e) => setLevel(e.target.value)}>
        <option value="">Any study level</option>
        {STUDY_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
      </select>

      <label className="sr-only" htmlFor="cs-subject">Subject</label>
      <select id="cs-subject" className={sel} value={subject} onChange={(e) => setSubject(e.target.value)}>
        <option value="">Any subject</option>
        {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      <button
        type="submit"
        data-tap
        className="rounded-[10px] bg-navy px-6 py-3 text-[0.92rem] font-semibold text-white transition-colors hover:bg-navy-deep"
      >
        Search {countryName}
      </button>
    </form>
  );
}
