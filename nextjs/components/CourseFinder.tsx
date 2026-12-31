"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Link from "next/link";
import { courses, subjects, tuitionInAud } from "@/lib/data/courses";
import { countries } from "@/lib/data/countries";
import { STUDY_LEVELS } from "@/lib/data/types";
import { CourseCard } from "./cards";
import { Button, ArrowRight, Card, H2, H3 } from "./ui";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const FEE_BANDS = [
  { id: "any", label: "Any fee" },
  { id: "low", label: "Under AUD 20,000", max: 20000 },
  { id: "mid", label: "AUD 20,000 – 40,000", min: 20000, max: 40000 },
  { id: "high", label: "Over AUD 40,000", min: 40000 },
];

const ENGLISH_OPTIONS = ["IELTS", "PTE", "No IELTS"];

export function CourseFinder() {
  const router = useRouter();
  const params = useSearchParams();

  const [q, setQ] = useState(params.get("q") ?? "");
  const [country, setCountry] = useState(params.get("country") ?? "");
  const [level, setLevel] = useState(params.get("level") ?? "");
  const [subject, setSubject] = useState(params.get("subject") ?? "");
  const [intake, setIntake] = useState(params.get("intake") ?? "");
  const [fee, setFee] = useState("any");
  const [english, setEnglish] = useState("");
  const [scholarshipOnly, setScholarshipOnly] = useState(false);
  const [sort, setSort] = useState<"relevance" | "fee" | "intake">("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const band = FEE_BANDS.find((b) => b.id === fee);

    const list = courses.filter((c) => {
      if (needle) {
        const hay = `${c.name} ${c.subject} ${c.university} ${c.city}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      if (country && c.countrySlug !== country) return false;
      if (level && c.level !== level) return false;
      if (subject && c.subject !== subject) return false;
      if (intake && !c.intakeMonths.some((m) => m.startsWith(intake))) return false;
      if (scholarshipOnly && !c.scholarshipAvailable) return false;

      if (english === "No IELTS" && c.englishTest.length) return false;
      if (english === "IELTS" && !c.englishTest.some((t) => t.includes("IELTS"))) return false;
      if (english === "PTE" && !c.englishTest.some((t) => t.includes("PTE"))) return false;

      if (band && (band.min !== undefined || band.max !== undefined)) {
        const aud = tuitionInAud(c);
        if (band.min !== undefined && aud < band.min) return false;
        if (band.max !== undefined && aud >= band.max) return false;
      }
      return true;
    });

    if (sort === "fee") list.sort((a, b) => tuitionInAud(a) - tuitionInAud(b));
    if (sort === "intake") {
      const rank = (c: (typeof courses)[number]) =>
        Math.min(...c.intakeMonths.map((m) => MONTHS.indexOf(m.trim())).filter((i) => i >= 0));
      list.sort((a, b) => rank(a) - rank(b));
    }
    return list;
  }, [q, country, level, subject, intake, fee, english, scholarshipOnly, sort]);

  function reset() {
    setQ(""); setCountry(""); setLevel(""); setSubject("");
    setIntake(""); setFee("any"); setEnglish(""); setScholarshipOnly(false);
    router.replace("/find-a-course");
  }

  const activeCount =
    [country, level, subject, intake, english].filter(Boolean).length +
    (fee !== "any" ? 1 : 0) + (scholarshipOnly ? 1 : 0);

  const sel =
    "w-full appearance-none rounded-[10px] border border-line bg-white px-3.5 py-2.5 text-[0.88rem] text-ink outline-none focus:border-sky";
  const labelCls = "block text-[0.76rem] font-semibold uppercase tracking-wider text-ink-mute";

  const filterPanel = (
    <div className="space-y-4">
      <div>
        <label htmlFor="f-country" className={labelCls}>Destination</label>
        <select id="f-country" className={`${sel} mt-1.5`} value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="">All destinations</option>
          {countries.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-level" className={labelCls}>Study level</label>
        <select id="f-level" className={`${sel} mt-1.5`} value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">All levels</option>
          {STUDY_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-subject" className={labelCls}>Subject area</label>
        <select id="f-subject" className={`${sel} mt-1.5`} value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">All subjects</option>
          {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-intake" className={labelCls}>Intake month</label>
        <select id="f-intake" className={`${sel} mt-1.5`} value={intake} onChange={(e) => setIntake(e.target.value)}>
          <option value="">Any intake</option>
          {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-fee" className={labelCls}>Tuition fee range</label>
        <select id="f-fee" className={`${sel} mt-1.5`} value={fee} onChange={(e) => setFee(e.target.value)}>
          {FEE_BANDS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
        </select>
        <p className="mt-1.5 text-[0.72rem] text-ink-mute">
          Compared in AUD so destinations line up. Each card shows the fee in its own currency.
        </p>
      </div>
      <div>
        <label htmlFor="f-english" className={labelCls}>English test</label>
        <select id="f-english" className={`${sel} mt-1.5`} value={english} onChange={(e) => setEnglish(e.target.value)}>
          <option value="">Any</option>
          {ENGLISH_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <label className="flex items-center gap-2.5 text-[0.88rem] text-ink-soft">
        <input
          type="checkbox"
          checked={scholarshipOnly}
          onChange={(e) => setScholarshipOnly(e.target.checked)}
          className="h-4 w-4 rounded border-line accent-[#1C5A8C]"
        />
        Scholarship available
      </label>

      {activeCount ? (
        <button
          type="button"
          onClick={reset}
          className="text-[0.84rem] font-semibold text-navy underline underline-offset-4"
        >
          Clear all filters
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-10">
      {/* Filters */}
      <div className="min-w-0">
        <form
          onSubmit={(e) => e.preventDefault()}
          role="search"
          className="rounded-[12px] border border-line bg-white p-4 shadow-[var(--shadow-card)]"
        >
          <label htmlFor="f-q" className={labelCls}>Course or subject</label>
          <input
            id="f-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. computer science"
            className="mt-1.5 w-full rounded-[10px] border border-line px-3.5 py-2.5 text-[0.9rem] outline-none focus:border-sky"
          />

          <button
            type="button"
            data-tap
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            className="mt-3 flex w-full items-center justify-between rounded-[10px] bg-mist px-4 py-2.5 text-[0.86rem] font-semibold text-navy lg:hidden"
          >
            Filters{activeCount ? ` (${activeCount})` : ""}
            <span aria-hidden className={`transition-transform ${filtersOpen ? "rotate-180" : ""}`}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>

          <div className={`${filtersOpen ? "block" : "hidden"} mt-4 lg:mt-5 lg:block`}>
            {filterPanel}
          </div>
        </form>

        {/* Side box (plan, p.10) */}
        <Card className="mt-5 bg-sky-soft">
          <H2 className="text-[1.05rem]">Scholarships for you</H2>
          <p className="mt-2 text-[0.87rem] leading-6 text-ink-soft">
            Government and university awards across all thirteen destinations, with the application
            windows that decide whether you can apply at all.
          </p>
          <div className="mt-4">
            <Button href="/scholarships" variant="ghost">
              See scholarships <ArrowRight />
            </Button>
          </div>
        </Card>
      </div>

      {/* Results */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p className="text-[0.92rem] text-ink-soft" aria-live="polite">
            <span className="font-semibold text-ink">{results.length}</span>{" "}
            {results.length === 1 ? "course" : "courses"} found
          </p>
          <div className="flex items-center gap-2">
            <label htmlFor="f-sort" className="text-[0.82rem] text-ink-mute">Sort by</label>
            <select
              id="f-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="appearance-none rounded-[9px] border border-line bg-white px-3 py-2 text-[0.85rem] outline-none focus:border-sky"
            >
              <option value="relevance">Relevance</option>
              <option value="fee">Tuition: low to high</option>
              <option value="intake">Next intake</option>
            </select>
          </div>
        </div>

        <h2 className="sr-only">Courses matching your search</h2>
        {results.length ? (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((c) => (
              <li key={c.slug}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
        ) : (
          <Card className="mt-6">
            <H3>No courses match those filters</H3>
            <p className="mt-2 text-[0.9rem] leading-6 text-ink-soft">
              Our counselors work with far more programs than the catalogue here holds. Tell us
              what you are looking for and we will find it.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button onClick={reset} variant="ghost">Clear filters</Button>
              <Button href="/book-counseling">Ask a counselor <ArrowRight /></Button>
            </div>
          </Card>
        )}

        <p className="mt-8 text-[0.84rem] leading-6 text-ink-mute">
          Tuition figures are 2026 indicative rates published by each institution. Confirm the
          exact fee on your offer letter.{" "}
          <Link href="/contact" className="font-semibold text-navy underline underline-offset-4">
            Tell us if something looks wrong
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
