import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { upcomingEvents, pastEvents, events } from "@/lib/data/content";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Eyebrow, H2, H3, Lede, Card } from "@/components/ui";
import { EventCard } from "@/components/cards";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd, webPageSchema, eventSchema } from "@/components/Schema";

const TITLE = "Study Abroad Events and Fairs 2027";
const DESCRIPTION =
  "Spot assessment days, seminars, fairs and webinars at our Melbourne, Dhaka, Colombo, Shenyang, Kuching and Thailand offices, and online. Free to attend.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/events" });

export default function EventsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/events", title: TITLE, description: DESCRIPTION }),
          ...upcomingEvents.map(eventSchema),
        ]}
      />
      <PageHero
        title="Study Abroad Events"
        lede="Meet university representatives, get an assessment on the spot, and ask the questions that are hard to settle over the phone. Every event is free to attend."
        crumbs={[{ name: "Events", href: "/events" }]}
        photo={photoFor("events")}
      />

      <Section>
        <Eyebrow>Coming up</Eyebrow>
        <H2>Upcoming Events</H2>
        {upcomingEvents.length ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((e) => (
              <li key={e.slug}><EventCard event={e} /></li>
            ))}
          </ul>
        ) : (
          <Card className="mt-8">
            <p className="text-[0.93rem] text-ink-soft">
              Nothing is scheduled right now. Leave your number below and we will tell you when
              the next spot assessment for your destination is announced.
            </p>
          </Card>
        )}
      </Section>

      <Section tone="mist">
        <div className="grid gap-9 lg:grid-cols-[1fr_24rem] lg:gap-14">
          <div>
            <Eyebrow>Register</Eyebrow>
            <H2>Save Your Seat</H2>
            <Lede>
              Seats at spot assessment days are limited because each student gets a real
              assessment, not a queue number. Register and we will confirm your slot by phone.
            </Lede>
            <ul className="mt-6 space-y-3">
              {[
                "Bring your transcripts, certificates and IELTS result if you have one",
                "University representatives attend the fairs and spot assessment days",
                "Parents are welcome and usually have the questions that matter most",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[0.92rem] leading-6 text-ink-soft">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="mt-1 shrink-0 text-sky">
                    <path d="m3.5 8.4 2.6 2.6 6.4-6.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[14px] border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <H3>Event registration</H3>
            <div className="mt-4">
              <LeadForm
                fields={["name", "phone", "country", "level"]}
                cta="Register for an event"
                source="events-register"
                columns={1}
              />
            </div>
          </div>
        </div>
      </Section>

      {pastEvents.length ? (
        <Section>
          <Eyebrow>Archive</Eyebrow>
          <H2>Past Events</H2>
          <Lede>Photographs from each event are added here after the day.</Lede>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pastEvents.map((e) => (
              <li key={e.slug}><EventCard event={e} /></li>
            ))}
          </ul>
        </Section>
      ) : null}

      <p className="sr-only">{events.length} events listed.</p>
    </>
  );
}
