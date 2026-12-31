"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { countries } from "@/lib/data/countries";
import { subjects, courses } from "@/lib/data/courses";
import { STUDY_LEVELS } from "@/lib/data/types";
import { DEST, visitorCountry } from "@/lib/geo";

/** Quick course search in the hero — hands off to the Course Finder (plan, p.7). */
export function HeroSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [level, setLevel] = useState("");
  const [subject, setSubject] = useState("");

  /* Start the search on the visitor's own destination, so someone in Canada
     does not have to pick Canada before searching. Everything stays
     changeable; this only sets where the dropdown opens. */
  useEffect(() => {
    const cc = visitorCountry();
    if (!cc || !DEST[cc]) return;
    const slug = DEST[cc][1].replace(/^\//, "");
    setDestination((d) => (d === "" ? slug : d));
  }, []);

  function go(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("country", destination);
    if (level) params.set("level", level);
    if (subject) params.set("subject", subject);
    router.push(`/find-a-course${params.size ? `?${params}` : ""}`);
  }

  return (
    <form className="mx-search" onSubmit={go} role="search">
      <h2>Find your course</h2>

      <div className="mx-fields">
        <div>
          <label className="mx-fl" htmlFor="hero-destination">Destination</label>
          <select
            id="hero-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            <option value="">Any destination</option>
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mx-fl" htmlFor="hero-level">Study level</label>
          <select id="hero-level" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">Any study level</option>
            {STUDY_LEVELS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mx-fl" htmlFor="hero-subject">Subject</label>
          <select id="hero-subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Any subject</option>
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="mx-btn mx-btn-navy">
        Search courses
        <svg className="mx-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.9"
                strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <p className="mx-hint">
        {courses.length} courses across {countries.length} destinations
      </p>
    </form>
  );
}
