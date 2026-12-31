import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { brand, accreditations } from "@/lib/site";
import { Logo } from "@/components/Logo";
import { Container, H2, H3, AccreditationRow } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";

/**
 * Ad landing page (plan, p.11). No main menu, so nothing competes with the
 * form. The site header and tab bar are hidden by the layout in this folder.
 */
export const metadata: Metadata = buildMetadata({
  title: "Check Your Study Abroad Eligibility Free",
  description:
    "Answer six questions and find out which study destinations your results and budget qualify for. A free eligibility check from Maximus, since 2014.",
  path: "/free-assessment",
});

export default function FreeAssessmentPage() {
  return (
    <div className="min-h-screen bg-mist">
      <header className="border-b border-line bg-white">
        <Container className="flex h-16 items-center">
          <Logo />
        </Container>
      </header>

      <Container className="py-10 sm:py-14" width="narrow">
        <div className="grid gap-9 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div>
            <h1 className="text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[2.2rem]">
              Check Your Study Abroad Eligibility in 2 Minutes
            </h1>
            <p className="mt-4 text-[1rem] leading-7 text-ink-soft">
              Six questions. We tell you which of our thirteen destinations your results and budget
              actually qualify for, and which to leave off the list.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                "No fee, and no obligation to apply",
                "A counselor calls with your result within one working day",
                `Serving students since ${brand.since} with ${brand.visaSuccess} visa successes`,
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[0.93rem] leading-6 text-ink-soft">
                  <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden className="mt-1 shrink-0 text-sky">
                    <path d="m3.5 8.4 2.6 2.6 6.4-6.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.13em] text-ink-mute">
                Accredited by
              </p>
              <div className="mt-3">
                <AccreditationRow items={accreditations} />
              </div>
            </div>
          </div>

          <div className="rounded-[16px] border border-line bg-white p-6 shadow-[var(--shadow-lift)] sm:p-7">
            <H2 className="text-[1.15rem]">Your free eligibility check</H2>
            <div className="mt-5">
              <LeadForm
                fields={["name", "phone", "lastDegree", "result", "englishTest", "country", "budget"]}
                cta="Check My Eligibility"
                source="free-assessment"
                columns={1}
              />
            </div>
          </div>
        </div>
      </Container>

      <footer className="border-t border-line bg-white py-6">
        <Container>
          <p className="text-[0.8rem] text-ink-mute">
            © {new Date().getFullYear()} {brand.name} · Counseling, admission and visa guidance are free.
          </p>
        </Container>
      </footer>
    </div>
  );
}
