import { brandStats, accreditations } from "@/lib/site";
import { AccreditationRow } from "./ui";

/** Trust bar under the hero on every country page (plan, p.8 section 2). */
export function TrustBar() {
  return (
    <div className="border-y border-line bg-mist">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-6 sm:px-7 lg:flex-row lg:items-center lg:justify-between lg:px-[22px]">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 lg:gap-x-10">
          {brandStats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[1.45rem] font-semibold leading-none tracking-[-0.025em] text-navy">
                {s.value}
              </dd>
              <p className="mt-1.5 text-[0.76rem] leading-4 text-ink-mute">{s.label}</p>
            </div>
          ))}
        </dl>
        <AccreditationRow items={accreditations} />
      </div>
    </div>
  );
}
