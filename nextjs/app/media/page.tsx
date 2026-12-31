import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { mediaItems, pressReleases } from "@/lib/data/content";
import { contact, brand } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Eyebrow, H2, H3, Lede, Card, Badge } from "@/components/ui";
import { MediaCard } from "@/components/cards";
import { JsonLd, webPageSchema, newsArticleSchema } from "@/components/Schema";
import { SITE_URL } from "@/lib/site";
import { CtaBand } from "@/components/CtaBand";

const TITLE = "Maximus in Media & Press Coverage";
const DESCRIPTION =
  "Television, newspaper and online coverage of Maximus Education & Migration, plus press releases on offices, partnerships, events and milestones.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/media" });

export default function MediaPage() {
  const outlets = Array.from(new Set(mediaItems.map((m) => m.outlet)));

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/media", title: TITLE, description: DESCRIPTION }),
          ...pressReleases.map((r) =>
            newsArticleSchema({
              title: r.title,
              date: r.date,
              summary: r.summary,
              url: `${SITE_URL}/media#${r.slug}`,
            }),
          ),
        ]}
      />
      <PageHero
        title="Maximus in Media & Press"
        lede={`Coverage of our students, our offices and our work since ${brand.since}.`}
        crumbs={[{ name: "Media & Press", href: "/media" }]}
        photo={photoFor("media")}
      />

      {/* The plan asks for this section (p.11); it stands with or without
          outlets, rather than disappearing when none are listed yet. */}
      <Section>
          <Eyebrow>As seen in</Eyebrow>
          <H2>Featured In</H2>
          {outlets.length ? (
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {outlets.map((o) => (
              <li
                key={o}
                className="flex h-20 items-center justify-center rounded-[10px] border border-line bg-mist px-3 text-center text-[0.78rem] font-semibold text-ink-mute"
              >
                {o}
              </li>
            ))}
          </ul>
          ) : (
            <p className="mt-6 max-w-2xl text-[0.97rem] leading-7 text-ink-soft">
              The outlets that cover Maximus are listed here with their logos. Nothing is
              shown until a piece actually runs.
            </p>
          )}
        </Section>

      <Section tone="mist">
        <Eyebrow>Coverage</Eyebrow>
        <H2>Media Coverage</H2>
        {mediaItems.length ? (
          <>
            <Lede>Filter by television, print or online. Each card links to the original.</Lede>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {mediaItems.map((m) => (
                <li key={m.slug}><MediaCard item={m} /></li>
              ))}
            </ul>
          </>
        ) : (
          /* Nothing invented here. Press coverage goes in as it happens. */
          <Card className="mt-8">
            <p className="text-[0.97rem] leading-7 text-ink-soft">
              We list coverage here once it is published, with a link to the original
              broadcast or article every time. Journalists writing about international
              education in any of the six countries we work in are welcome to get in
              touch using the media contact below.
            </p>
          </Card>
        )}
      </Section>

      <Section>
        <Eyebrow>Announcements</Eyebrow>
        <H2>Press Releases</H2>
        <ul className="mt-8 space-y-4">
          {pressReleases.map((r) => (
            <li key={r.slug} id={r.slug}>
              <Card>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone="line">
                    {new Date(r.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                  </Badge>
                </div>
                <H3 className="mt-2.5">{r.title}</H3>
                <p className="mt-2 text-[0.91rem] leading-6 text-ink-soft">{r.summary}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <Eyebrow>For journalists</Eyebrow>
        <H2>Media Contact</H2>
        <Card className="mt-7 max-w-xl">
          <H3>Press enquiries</H3>
          <dl className="mt-3 space-y-2 text-[0.92rem] text-ink-soft">
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">Email</dt>
              <dd><a href={`mailto:${contact.pressEmail}`} className="text-navy underline underline-offset-4">{contact.pressEmail}</a></dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">Phone</dt>
              <dd><a href={`tel:${contact.phoneHref}`} className="text-navy underline underline-offset-4">{contact.phone}</a></dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-ink">Hours</dt>
              <dd>{contact.hours}</dd>
            </div>
          </dl>
        </Card>
      </Section>
      <CtaBand source="media" />

    </>
  );
}
