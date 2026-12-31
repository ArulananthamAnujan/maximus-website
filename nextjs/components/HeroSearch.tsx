"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { countries } from "@/lib/data/countries";
import { subjects } from "@/lib/data/courses";
import { STUDY_LEVELS } from "@/lib/data/types";

/** Quick course search in the hero — hands off to the Course Finder (plan, p.7). */
export function HeroSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [level, setLevel] = useState("");
  const [subject, setSubject] = useState("");

  function go(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("country", destination);
    if (level) params.set("level", level);
    if (subject) params.set("subject", subject);
    router.push(`/find-a-course${params.size ? `?${params}` : ""}`);
  }

  const sel =
    "w-full appearance-none rounded-[10px] border border-line bg-white px-3 py-3 text-[0.88rem] text-ink outline-none transition-colors focus:border-sky";

  return (
    <form
      onSubmit={go}
      className="rounded-[14px] border border-line bg-white p-4 shadow-[var(--shadow-lift)]"
    >
      <p className="mb-3 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-navy">
        Find your course
      </p>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <label className="sr-only" htmlFor="hero-destination">Destination</label>
        <select id="hero-destination" className={sel} value={destination} onChange={(e) => setDestination(e.target.value)}>
          <option value="">Any destination</option>
          {countries.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>

        <label className="sr-only" htmlFor="hero-level">Study level</label>
        <select id="hero-level" className={sel} value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">Any study level</option>
          {STUDY_LEVELS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>

        <label className="sr-only" htmlFor="hero-subject">Subject</label>
        <select id="hero-subject" className={`${sel} sm:col-span-2`} value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">Any subject</option>
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        data-tap
        className="mt-3 w-full rounded-[10px] bg-navy px-5 py-3 text-[0.93rem] font-semibold text-white transition-colors hover:bg-navy-deep"
      >
        Search courses
      </button>
    </form>
  );
}
