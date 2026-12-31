import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { brand, contact } from "@/lib/site";
import { offices } from "@/lib/data/offices";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Container, H2, H3, Card } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd, webPageSchema } from "@/components/Schema";

const TITLE = "Book Free Study Abroad Counseling Today";
const DESCRIPTION =
  "Book a free counseling session with Maximus. Office visit in Dhaka, Chattogram or Sylhet, or a virtual session. A counselor calls within one working day.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/book-counseling" });

export default function BookCounselingPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/book-counseling", title: TITLE, description: DESCRIPTION })} />
      <PageHero
        title="Book Your Free Counseling Session"
        lede="Forty-five minutes with a counselor who works on your destination every day. Bring your results; leave with a shortlist, a real cost and a timeline."
        crumbs={[{ name: "Book Counseling", href: "/book-counseling" }]}
        photo={photoFor("book-counseling")}
      />

      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-9 lg:grid-cols-[1fr_21rem] lg:gap-14">
          <div className="rounded-[16px] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
            <LeadForm
              fields={[
                "name", "phone", "email", "country", "level",
                "lastDegree", "result", "englishTest",
                "counselingType", "office", "preferredDate",
              ]}
              cta="Book My Free Session"
              source="book-counseling"
              note="We will not share your details with anyone else. A counselor confirms your slot by phone, usually the same working day."
            />
          </div>

          <aside className="space-y-5">
            <Card>
              <H2 className="text-[1.15rem]">What happens next</H2>
              <ol className="mt-3 space-y-3 text-[0.88rem] leading-6 text-ink-soft">
                {[
                  "A counselor calls to confirm your slot, usually the same working day.",
                  "You attend in person or online, with your transcripts and any English test result.",
                  "You leave with a shortlist, the real cost in BDT, and the deadlines you are working to.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span
                      aria-hidden
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-[0.72rem] font-bold text-white"
                    >
                      {i + 1}
                    </span>
                    {t}
                  </li>
                ))}
              </ol>
            </Card>

            <Card>
              <H2 className="text-[1.15rem]">Bring with you</H2>
              <ul className="mt-3 space-y-2 text-[0.88rem] leading-6 text-ink-soft">
                {["Academic transcripts and certificates", "Passport, if you have one", "IELTS or PTE result, if you have sat it", "A rough idea of your yearly budget"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden className="mt-1 shrink-0 text-sky">
                      <path d="m3.5 8.4 2.6 2.6 6.4-6.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-line pt-3 text-[0.85rem] leading-6 text-ink-mute">
                Nothing yet? Come anyway. The first session is about planning.
              </p>
            </Card>

            <Card className="bg-sky-soft">
              <H2 className="text-[1.15rem]">Offices</H2>
              <ul className="mt-3 space-y-3 text-[0.86rem] leading-6 text-ink-soft">
                {offices.map((o) => (
                  <li key={o.slug}>
                    <span className="font-semibold text-ink">{o.area}</span>
                    <br />
                    {o.address}, {o.city}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-sky/25 pt-3 text-[0.85rem] text-ink-soft">
                {contact.hours}
              </p>
            </Card>

            <p className="text-[0.82rem] leading-6 text-ink-mute">
              Counseling, admission support and visa guidance are free. {brand.name} has served
              students since {brand.since}.
            </p>
          </aside>
        </div>
      </Container>
    </>
  );
}
