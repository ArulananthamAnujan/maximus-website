import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { offices, getOffice } from "@/lib/data/offices";
import { brand, brandStats, accreditations } from "@/lib/site";
import { Section, Container, Eyebrow, H2, H3, Lede, Button, Card, ArrowRight, Photo, Avatar, StatBlock, AccreditationRow } from "@/components/ui";
import { photoFor } from "@/lib/data/images";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Accordion } from "@/components/Accordion";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd, localBusinessSchema, faqSchema } from "@/components/Schema";

export function generateStaticParams() {
  return offices.map((o) => ({ office: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ office: string }>;
}): Promise<Metadata> {
  const { office: slug } = await params;
  const office = getOffice(slug);
  if (!office) {
    return buildMetadata({ title: "Office not found", description: "This office page no longer exists.", path: `/offices/${slug}`, noIndex: true });
  }
  return buildMetadata({
    title: `Study Abroad Consultant in ${office.area}`,
    description:
      `Visit Maximus Education & Migration in ${office.area}, ${office.city}. Free counseling, admission and visa support for Canada, the UK, Australia, Europe and more.`.slice(0, 155),
    path: `/offices/${office.slug}`,
  });
}

export default async function OfficePage({ params }: { params: Promise<{ office: string }> }) {
  const { office: slug } = await params;
  const office = getOffice(slug);
  if (!office) notFound();

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`;

  return (
    <>
      <JsonLd data={[localBusinessSchema(office), faqSchema(office.faqs)]} />

      <div className="border-b border-line bg-mist">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs
            items={[
              { name: "Our Offices", href: "/offices" },
              { name: office.area, href: `/offices/${office.slug}` },
            ]}
          />
          <h1 className="mt-5 max-w-3xl text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[2.3rem]">
            Study Abroad Consultant in {office.area}
          </h1>
          <p className="mt-3 max-w-2xl text-[1rem] leading-7 text-ink-soft">{office.intro}</p>
        </Container>
      </div>

      <Container className="py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_21rem] lg:gap-12">
          <div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {[
                { k: "Address", v: `${office.address}, ${office.city} ${office.postcode}` },
                { k: "Phone", v: office.phone, href: `tel:${office.phone.replace(/\s/g, "")}` },
                { k: "Email", v: office.email, href: `mailto:${office.email}` },
                { k: "Opening hours", v: office.hours },
              ].map((row) => (
                <div key={row.k} className="rounded-[12px] border border-line bg-white p-6">
                  <dt className="text-[0.76rem] font-semibold uppercase tracking-wider text-ink-mute">{row.k}</dt>
                  <dd className="mt-1.5 text-[0.93rem] leading-6 text-ink">
                    {row.href ? (
                      <a href={row.href} className="font-medium text-navy hover:underline">{row.v}</a>
                    ) : (
                      row.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 overflow-hidden rounded-[12px] border border-line">
              <iframe
                title={`Map to the Maximus ${office.area} office`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0"
              />
            </div>

            <div className="mt-4">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-tap
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-line bg-white px-4 py-2.5 text-[0.86rem] font-semibold text-navy hover:border-sky"
              >
                Get directions <ArrowRight />
              </a>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[14px] bg-orange p-6 text-white shadow-[var(--shadow-lift)]">
              <H3>Get Free Counseling</H3>
              <p className="mt-2 text-[0.88rem] leading-6 text-white/85">
                Book a slot at the {office.area} office, or ask for a call instead.
              </p>
              <div className="mt-5">
                <LeadForm
                  fields={["name", "phone", "country"]}
                  cta="Request a session"
                  source={`office-${office.slug}`}
                  tone="dark"
                  columns={1}
                  note="A counselor at this office will call you to confirm."
                />
              </div>
            </div>
          </aside>
        </div>
      </Container>

      <Section tone="mist">
        <Eyebrow>{office.area}</Eyebrow>
        <H2>Study Abroad Consultancy in {office.area}</H2>
        <Lede>{office.intro}</Lede>

        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          <Card>
            <H3>Free Admission and Visa Assistance</H3>
            <ul className="mt-3 space-y-2.5">
              {[
                "Free counseling and course selection",
                "University application and offer letter",
                "Scholarship applications and deadlines",
                "Financial documents and statement of purpose",
                "Visa file preparation and submission",
                "Pre-departure briefing before you fly",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[0.9rem] leading-6 text-ink-soft">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="mt-1 shrink-0 text-sky">
                    <path d="m3.5 8.4 2.6 2.6 6.4-6.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <H3>Why Choose Maximus {office.area}?</H3>
            <ul className="mt-3 space-y-2.5">
              {office.strengths.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[0.9rem] leading-6 text-ink-soft">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="mt-1 shrink-0 text-orange">
                    <path d="m3.5 8.4 2.6 2.6 6.4-6.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section>
        <Eyebrow>Our strengths</Eyebrow>
        <H2>Serving Students Since {brand.since}</H2>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {brandStats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd><StatBlock value={s.value} label={s.label} /></dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <AccreditationRow items={accreditations} />
        </div>
      </Section>

      {/* The plan asks for this section on every office page (p.10). It
          stands even where no team member is published yet. */}
      <Section tone="mist">
        <Eyebrow>People</Eyebrow>
        <H2>Meet the {office.area} Team</H2>
        {office.team.length ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {office.team.map((m, i) => (
            <li key={`${m.name}-${i}`}>
              <Card className="h-full">
                <Avatar name={m.name} size={64} />
                <H3 className="mt-4">{m.name}</H3>
                <p className="mt-1 text-[0.84rem] font-medium text-sky">{m.role}</p>
                <p className="mt-1 text-[0.84rem] text-ink-mute">{m.countries}</p>
              </Card>
            </li>
            ))}
          </ul>
        ) : (
          <Card className="mt-8">
            <p className="text-[0.97rem] leading-7 text-ink-soft">
              The counselors who work from {office.area} are listed here with the
              destinations each of them handles, so you know who you will be sitting
              with before you come in. Call or email the office in the meantime and
              you will be put with the right person.
            </p>
          </Card>
        )}

        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Photo
              key={i}
              seed={`${office.slug}-photo-${i}`}
              src={photoFor(`${office.slug}-photo-${i}`)}
              alt={`Maximus ${office.area} office`}
              ratio="aspect-[4/3]"
              rounded="rounded-[12px]"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>Reviews</Eyebrow>
        <H2>Google Reviews for This Office</H2>
        <Card className="mt-7">
          <p className="text-[0.93rem] leading-7 text-ink-soft">
            Connect this office&apos;s Google Business Profile to show its live reviews here.
            Until then, students can read reviews directly on the profile.
          </p>
          <div className="mt-4">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-navy hover:text-sky"
            >
              Open the Google Business Profile <ArrowRight />
            </a>
          </div>
        </Card>
      </Section>

      <Section tone="mist">
        <Eyebrow>Questions</Eyebrow>
        <H2>FAQs</H2>
        <div className="mt-8 max-w-4xl">
          <Accordion items={office.faqs} />
        </div>
      </Section>

      <section className="bg-orange">
        <Container className="py-12">
          <div className="flex flex-col items-start justify-between gap-6 text-white lg:flex-row lg:items-center">
            <h2 className="text-[1.6rem] font-semibold leading-snug tracking-[-0.025em] sm:text-[1.9rem]">
              Book a session at our {office.area} office
            </h2>
            <Button href="/book-counseling" variant="white" size="lg" className="shrink-0">
              Book Counseling <ArrowRight />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
