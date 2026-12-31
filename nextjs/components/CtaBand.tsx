import Image from "next/image";
import { img } from "@/lib/data/images";
import { Container } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";

/**
 * The orange "Get Free Counseling Today" band.
 *
 * The plan asks for a Book Counseling button and a short lead form on every
 * page (p.17). Ten pages had the button but no form — this band is what they
 * were missing, lifted out of the home page so there is one copy of it.
 */
export function CtaBand({ source }: { source: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-orange-deep via-orange to-orange-deep">
            <Image
              src={img.ctaBand}
              alt=""
              fill
              sizes="100vw"
              className="-z-10 object-cover object-center opacity-35"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-orange/92" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-orange-deep/35 via-transparent to-orange-deep/45" />

            <Container className="py-16 lg:py-20">
              <div className="grid items-center gap-9 lg:grid-cols-[1fr_0.85fr] lg:gap-14">
                <div className="text-white">
                  <p className="rule-eyebrow text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/85">
                    Free counseling
                  </p>
                  <h2 className="mt-4 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[2.5rem]">
                    Get Free Counseling Today
                  </h2>
                  <p className="mt-4 max-w-lg text-[1.02rem] leading-7 text-white/90">
                    Leave your number and a counselor will call you within one working day. Bring
                    your results to the session and you will leave with a shortlist, not a brochure.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-[0.94rem] text-white/90">
                    {["No fee for counseling, admission or visa guidance", "Offices in six countries, head office in Melbourne", "Office visit or virtual session"].map((t) => (
                      <li key={t} className="flex items-start gap-2.5">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className="mt-0.5 shrink-0">
                          <circle cx="9" cy="9" r="8" fill="rgba(255,255,255,0.28)" />
                          <path d="m5.6 9.2 2.2 2.2 4.6-4.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[14px] bg-navy-ink/85 p-6 shadow-[0_24px_60px_-24px_rgba(5,24,40,0.9)] backdrop-blur-sm">
                  <LeadForm
                    fields={["name", "phone", "country"]}
                    cta="Book Counseling"
                    source={source}
                    tone="dark"
                    columns={1}
                  />
                </div>
              </div>
            </Container>
          </section>
  );
}
