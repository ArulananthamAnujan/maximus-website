import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/lib/data/content";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Container, Eyebrow, H2, H3, Button, Card, ArrowRight } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd, webPageSchema } from "@/components/Schema";

const TITLE = "Our Study Abroad Services: Free Support";
const DESCRIPTION =
  "Free counseling, course and university selection, admission, scholarship support, visa guidance and pre-departure briefing for students since 2014.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/services" });

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/services", title: TITLE, description: DESCRIPTION })} />
      <PageHero
        title="Our Study Abroad Services"
        lede="Six services, all free to you. We are paid by the institutions you enrol with, never by the student, and we will tell you when the right option for you is one we do not represent."
        crumbs={[{ name: "Services", href: "/services" }]}
        photo={photoFor("services")}
      />

      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
          <div className="space-y-10">
            {services.map((s, i) => (
              <section key={s.slug} id={s.slug} className="scroll-mt-28">
                <span
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-sky-soft text-[0.9rem] font-bold text-navy"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-4 text-[1.4rem] font-semibold tracking-[-0.02em]">{s.title}</h2>
                <p className="mt-2 text-[0.95rem] font-medium text-navy">{s.short}</p>
                <p className="mt-3 max-w-2xl text-[0.97rem] leading-7 text-ink-soft">{s.body}</p>
              </section>
            ))}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="Services" className="rounded-[12px] border border-line bg-mist p-5">
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.13em] text-ink-mute">
                On this page
              </p>
              <ul className="mt-3 space-y-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <a href={`#${s.slug}`} className="text-[0.88rem] text-ink-soft hover:text-navy hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <Card className="mt-5">
              <H3>Book a free session</H3>
              <p className="mt-2 text-[0.87rem] leading-6 text-ink-soft">
                Leave your number and a counselor will call within one working day.
              </p>
              <div className="mt-4">
                <LeadForm fields={["name", "phone"]} cta="Request a call" source="services-sidebar" columns={1} />
              </div>
            </Card>
          </aside>
        </div>
      </Container>

      <Section tone="mist">
        <Eyebrow>Next step</Eyebrow>
        <H2>Ready to start?</H2>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/book-counseling" size="lg">Book Counseling <ArrowRight /></Button>
          <Button href="/find-a-course" variant="ghost" size="lg">Browse courses</Button>
        </div>
      </Section>
    </>
  );
}
