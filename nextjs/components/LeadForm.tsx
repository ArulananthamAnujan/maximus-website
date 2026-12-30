"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { countries } from "@/lib/data/countries";
import { offices } from "@/lib/data/offices";
import { STUDY_LEVELS } from "@/lib/data/types";

type FieldName =
  | "name" | "phone" | "email" | "country" | "level" | "intake" | "startYear"
  | "lastDegree" | "result" | "englishTest" | "counselingType" | "office"
  | "preferredDate" | "budget" | "message";

export type LeadFormProps = {
  /** Which fields to render, in order. */
  fields: FieldName[];
  /** Appears on the submit button. */
  cta: string;
  /** Recorded with the lead so the counselor knows where it came from. */
  source: string;
  /** Pre-selected country slug on a country page. */
  defaultCountry?: string;
  /** Pre-filled course name on a course enquiry (plan, p.10). */
  course?: string;
  tone?: "light" | "dark";
  columns?: 1 | 2;
  note?: string;
};

const YEARS = ["2027", "2028", "2029"];
const INTAKES = ["January / February", "April / May", "July / August", "September / October"];
const ENGLISH = ["IELTS", "PTE", "TOEFL", "Duolingo", "Not taken yet"];
const DEGREES = ["SSC", "HSC", "Diploma", "Bachelor's", "Master's"];

export function LeadForm({
  fields, cta, source, defaultCountry, course,
  tone = "light", columns = 2, note,
}: LeadFormProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dark = tone === "dark";
  const labelCls = `block text-[0.78rem] font-semibold ${dark ? "text-white/80" : "text-ink-soft"}`;
  const inputCls = `mt-1.5 w-full rounded-[10px] border px-3.5 py-2.5 text-[0.92rem] outline-none transition-colors ${
    dark
      ? "border-white/25 bg-white/10 text-white placeholder:text-white/45 focus:border-white/60"
      : "border-line bg-white text-ink placeholder:text-ink-mute/70 focus:border-sky"
  }`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source, course, submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error("Request failed");
      router.push(`/thank-you?from=${encodeURIComponent(source)}`);
    } catch {
      setBusy(false);
      setError("Something went wrong. Please call us or try again in a moment.");
    }
  }

  const field = (name: FieldName) => {
    switch (name) {
      case "name":
        return <Text key={name} name="name" label="Full name" required placeholder="Your full name" cls={inputCls} labelCls={labelCls} />;
      case "phone":
        return <Text key={name} name="phone" label="Mobile number" required type="tel" placeholder="01XXXXXXXXX" cls={inputCls} labelCls={labelCls} />;
      case "email":
        return <Text key={name} name="email" label="Email" required type="email" placeholder="you@example.com" cls={inputCls} labelCls={labelCls} />;
      case "message":
        return (
          <div key={name} className="sm:col-span-2">
            <label htmlFor="message" className={labelCls}>How can we help?</label>
            <textarea id="message" name="message" rows={4} className={inputCls} placeholder="Tell us what you are planning" />
          </div>
        );
      case "country":
        return (
          <Select key={name} name="country" label="Preferred country" required defaultValue={defaultCountry} cls={inputCls} labelCls={labelCls}
            options={countries.map((c) => ({ value: c.slug, label: c.theName ?? c.name }))} />
        );
      case "level":
        return <Select key={name} name="level" label="Study level" required cls={inputCls} labelCls={labelCls}
          options={STUDY_LEVELS.map((l) => ({ value: l, label: l }))} />;
      case "intake":
        return <Select key={name} name="intake" label="Preferred intake" required cls={inputCls} labelCls={labelCls}
          options={INTAKES.map((i) => ({ value: i, label: i }))} />;
      case "startYear":
        return <Select key={name} name="startYear" label="Start year" required cls={inputCls} labelCls={labelCls}
          options={YEARS.map((y) => ({ value: y, label: y }))} />;
      case "lastDegree":
        return <Select key={name} name="lastDegree" label="Last completed degree" required cls={inputCls} labelCls={labelCls}
          options={DEGREES.map((d) => ({ value: d, label: d }))} />;
      case "result":
        return <Text key={name} name="result" label="Result (GPA or CGPA)" placeholder="e.g. 4.50" cls={inputCls} labelCls={labelCls} />;
      case "englishTest":
        return <Select key={name} name="englishTest" label="English test" cls={inputCls} labelCls={labelCls}
          options={ENGLISH.map((t) => ({ value: t, label: t }))} />;
      case "budget":
        return <Text key={name} name="budget" label="Yearly budget (BDT)" placeholder="e.g. 20,00,000" cls={inputCls} labelCls={labelCls} />;
      case "counselingType":
        return <Select key={name} name="counselingType" label="Counseling type" required cls={inputCls} labelCls={labelCls}
          options={[{ value: "Office visit", label: "Office visit" }, { value: "Virtual", label: "Virtual (phone or video)" }]} />;
      case "office":
        return <Select key={name} name="office" label="Preferred office" cls={inputCls} labelCls={labelCls}
          options={offices.map((o) => ({ value: o.slug, label: `${o.area}, ${o.city}` }))} />;
      case "preferredDate":
        return (
          <div key={name} className="grid grid-cols-2 gap-3 sm:col-span-2">
            <Text name="preferredDate" label="Preferred date" type="date" cls={inputCls} labelCls={labelCls} />
            <Text name="preferredTime" label="Preferred time" type="time" cls={inputCls} labelCls={labelCls} />
          </div>
        );
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate={false} className={dark ? "form-dark" : undefined}>
      <div className={`grid gap-3.5 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
        {fields.map(field)}
      </div>

      {course ? <input type="hidden" name="courseName" value={course} /> : null}
      {/* Simple bot trap. Real submissions leave this empty. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px] h-0 w-0" />

      {error ? (
        <p role="alert" className={`mt-3 text-[0.85rem] ${dark ? "text-white" : "text-orange-deep"}`}>
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={busy}
        data-tap
        className={`mt-5 w-full rounded-[10px] px-6 py-3.5 text-[0.97rem] font-semibold transition-colors disabled:opacity-60 ${
          dark ? "bg-white text-navy hover:bg-mist" : "bg-orange text-white hover:bg-orange-deep"
        }`}
      >
        {busy ? "Sending…" : cta}
      </button>

      <p className={`mt-3 text-[0.76rem] leading-5 ${dark ? "text-white/60" : "text-ink-mute"}`}>
        {note ?? "We will not share your details with anyone else. A counselor usually calls within one working day."}
      </p>
    </form>
  );
}

function Text({
  name, label, cls, labelCls, type = "text", required, placeholder,
}: {
  name: string; label: string; cls: string; labelCls: string;
  type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelCls}>
        {label} {required ? <span aria-hidden className="text-orange">*</span> : null}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} className={cls} />
    </div>
  );
}

function Select({
  name, label, options, cls, labelCls, required, defaultValue,
}: {
  name: string; label: string; cls: string; labelCls: string;
  options: { value: string; label: string }[]; required?: boolean; defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelCls}>
        {label} {required ? <span aria-hidden className="text-orange">*</span> : null}
      </label>
      <select id={name} name={name} required={required} defaultValue={defaultValue ?? ""} className={cls}>
        <option value="" disabled>
          Select
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-ink">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
