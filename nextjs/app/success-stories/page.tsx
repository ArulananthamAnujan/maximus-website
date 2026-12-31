import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { successStories } from "@/lib/data/content";
import { countries } from "@/lib/data/countries";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Eyebrow, H2, H3, Lede, Button, Card, ArrowRight } from "@/components/ui";
import { StoryCard } from "@/components/cards";
import { JsonLd, webPageSchema } from "@/components/Schema";
import { CtaBand } from "@/components/CtaBand";
import { Flag } from "@/components/Flag";

const TITLE = "Student Success Stories & Visa Approvals";
const DESCRIPTION =
  "Bangladeshi students who received their visas through Maximus, in their own words. Video and written stories, published with each student's consent.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/success-stories" });

export default function SuccessStoriesPage() {
  const byCountry = countries
    .map((c) => ({ country: c, stories: successStories.filter((s) => s.countrySlug === c.slug) }))
    .filter((g) => g.stories.length);

  return (
    <>
      <JsonLd data={webPageSchema({ path: "/success-stories", title: TITLE, description: DESCRIPTION })} />
      <PageHero
        title="Student Success Stories"
        lede="Every story on this page is published with the student's written consent. We do not post a review the student has not seen and approved."
        crumbs={[{ name: "Success Stories", href: "/success-stories" }]}
        photo={photoFor("success-stories")}
      />

      {successStories.length ? (
        <>
          <Section>
            <Eyebrow>All stories</Eyebrow>
            <H2>From First Session to Departure</H2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {successStories.map((s) => (
                <li key={s.slug}><StoryCard story={s} /></li>
              ))}
            </ul>
          </Section>

          {byCountry.map((g) => (
            <Section key={g.country.slug} tone="mist">
              <Eyebrow>{g.country.name}</Eyebrow>
              <H2>
                <Flag code={g.country.flag} className="mr-2 h-[0.8rem]" />
                {g.country.name} Students
              </H2>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {g.stories.map((s) => (
                  <li key={s.slug}><StoryCard story={s} /></li>
                ))}
              </ul>
              <div className="mt-7">
                <Button href={`/${g.country.slug}`} variant="ghost">
                  Study in {g.country.theName ?? g.country.name} <ArrowRight />
                </Button>
              </div>
            </Section>
          ))}
        </>
      ) : (
        <Section>
          <Card>
            <H3>No stories published yet</H3>
            <p className="mt-2 text-[0.93rem] leading-6 text-ink-soft">
              Stories appear here once a student has given written consent for us to publish
              their words and their result.
            </p>
          </Card>
        </Section>
      )}

      <Section tone="navy">
        <Eyebrow light>Your turn</Eyebrow>
        <H2 className="text-white">Start Your Own Application</H2>
        <Lede className="text-white/70">
          A free session, a shortlist you can actually get into, and a timeline that works
          backwards from your intake.
        </Lede>
        <div className="mt-7">
          <Button href="/book-counseling" size="lg">Book Counseling <ArrowRight /></Button>
        </div>
      </Section>
      <CtaBand source="success-stories" />

    </>
  );
}
