import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { events, eventsForCountry } from "@/lib/data/content";
import { getCountry } from "@/lib/data/countries";
import { Section, Container, Eyebrow, H2, H3, Card, Button, ArrowRight } from "@/components/ui";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EventCard } from "@/components/cards";
import { LeadForm } from "@/components/LeadForm";
import { Flag } from "@/components/Flag";
import { JsonLd, eventSchema, breadcrumbSchema } from "@/components/Schema";

/**
 * One event, at its own URL.
 *
 * event-sitemap.xml has always advertised these, and the plan asks for Event
 * schema per event, but the route did not exist: all six URLs in that sitemap
 * returned 404. Each event now has a page that can be registered for, shared
 * and indexed on its own.
 */
export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

const getEvent = (slug: string) => events.find((e) => e.slug === slug);

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ev = getEvent(slug);
  if (!ev)
    return buildMetadata({
      title: "Event not found",
      description: "This event is no longer listed.",
      path: `/events/${slug}`,
      noIndex: true,
    });

  return buildMetadata({
    title: `${ev.title} | ${fmt(ev.date)}`.slice(0, 60),
    description: ev.summary.slice(0, 155),
    path: `/events/${ev.slug}`,
  });
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = getEvent(slug);
  if (!ev) notFound();

  const countries = ev.countries
    .map((s) => getCountry(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  /* Other events a reader of this one would plausibly want, nearest first. */
  const related = (
    ev.countries.length ? eventsForCountry(ev.countries[0]) : events
  )
    .filter((e) => e.slug !== ev.slug)
    .concat(events.filter((e) => e.slug !== ev.slug))
    .filter((e, i, a) => a.findIndex((x) => x.slug === e.slug) === i)
    .slice(0, 3);

  const crumbs = [
    { name: "Events", href: "/events" },
    { name: ev.title, href: `/events/${ev.slug}` },
  ];

  return (
    <>
      <JsonLd data={[eventSchema(ev), breadcrumbSchema(crumbs)]} />

      <div className="border-b border-line bg-mist">
        <Container className="py-10 sm:py-12" width="narrow">
          <Breadcrumbs items={crumbs} />

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Eyebrow>{ev.type}</Eyebrow>
            {ev.past ? (
              <span className="rounded-full bg-ink/8 px-2.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink-mute">
                Past event
              </span>
            ) : null}
          </div>

          <h1 className="mt-3 text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.03em] sm:text-[2.2rem]">
            {ev.title}
          </h1>

          <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-3">
            <div>
              <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ink-mute">
                {ev.past ? "Held" : "Date"}
              </dt>
              <dd className="mt-1 text-[0.95rem] font-medium text-ink">
                <time dateTime={ev.date}>{fmt(ev.date)}</time>
                {ev.endDate ? (
                  <>
                    {" – "}
                    <time dateTime={ev.endDate}>{fmt(ev.endDate)}</time>
                  </>
                ) : null}
              </dd>
            </div>
            <div>
              <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ink-mute">
                Venue
              </dt>
              <dd className="mt-1 text-[0.95rem] font-medium text-ink">
                {ev.venue}
                <span className="block text-ink-mute">{ev.city}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ink-mute">
                Destinations
              </dt>
              <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1.5">
                {countries.length ? (
                  countries.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/${c.slug}`}
                      className="mx-pill inline-flex items-center text-[0.92rem] font-medium text-navy underline underline-offset-[3px]"
                    >
                      <Flag code={c.flag} className="h-[0.72rem]" />
                      {c.name}
                    </Link>
                  ))
                ) : (
                  <span className="text-[0.95rem] font-medium text-ink">All destinations</span>
                )}
              </dd>
            </div>
          </dl>
        </Container>
      </div>

      <Section>
        <Container width="narrow">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <H2>What happens at this event</H2>
              <p className="mt-4 text-[1.02rem] leading-[1.7] text-ink-soft">{ev.summary}</p>

              <H3 className="mt-9">What to bring</H3>
              <ul className="mt-3 space-y-2 text-[0.98rem] leading-[1.65] text-ink-soft">
                <li>Academic transcripts and certificates, originals and photocopies</li>
                <li>Your IELTS, PTE or Duolingo result, if you have one</li>
                <li>Passport, or your National ID if you have not applied for one yet</li>
                <li>A rough idea of your budget, so a counselor can be straight with you</li>
              </ul>

              <p className="mt-7 text-[0.92rem] leading-[1.65] text-ink-mute">
                Attendance is free and there is no obligation to apply through Maximus.
                If your results or budget do not fit the destination on the day, a
                counselor will tell you so rather than take an application that will not
                succeed.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/events" variant="ghost">
                  All events <ArrowRight />
                </Button>
                <Button href="/book-counseling">
                  Book free counseling <ArrowRight />
                </Button>
              </div>
            </div>

            <div>
              <Card className="p-6 sm:p-7">
                <H3>{ev.past ? "Tell me about the next one" : "Register for this event"}</H3>
                <p className="mt-2 text-[0.9rem] leading-[1.6] text-ink-mute">
                  {ev.past
                    ? "This one has already been held. Leave your details and a counselor will let you know when the next event for this destination is scheduled."
                    : `A counselor will confirm your place at ${ev.venue} and send you the schedule.`}
                </p>
                <div className="mt-5">
                  <LeadForm
                    fields={["name", "phone", "country", "level"]}
                    cta={ev.past ? "Notify me" : "Register for this event"}
                    source={`event-${ev.slug}`}
                    defaultCountry={ev.countries[0]}
                    columns={1}
                  />
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {related.length ? (
        <Section tone="mist">
          <Container width="narrow">
            <H2>Other events</H2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
