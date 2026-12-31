import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { flagshipScholarships } from "@/lib/data/content";
import { countries, inSentence } from "@/lib/data/countries";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Eyebrow, H2, H3, Lede, Button, Card, ArrowRight, Badge } from "@/components/ui";
import { JsonLd, webPageSchema } from "@/components/Schema";
import { CtaBand } from "@/components/CtaBand";
import { Flag } from "@/components/Flag";

const TITLE = "Scholarships to Study Abroad 2027 Guide";
const DESCRIPTION =
  "Scholarships for Bangladeshi students in Canada, South Korea, Europe, Australia, Malaysia, New Zealand and the UK, with eligibility and deadlines.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/scholarships" });

export default function ScholarshipsPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/scholarships", title: TITLE, description: DESCRIPTION })} />
      <PageHero
        title="Scholarships for Bangladeshi Students"
        lede="Most students miss scholarships because of deadlines, not grades. The windows below close months before the intake starts, so work backwards from them."
        crumbs={[{ name: "Scholarships", href: "/scholarships" }]}
        photo={photoFor("scholarships")}
      />

      <Section>
        <Eyebrow>Fully and partly funded</Eyebrow>
        <H2>Major Scholarships Across Our Destinations</H2>
        <Lede>
          Amounts and deadlines change every year. Confirm the current window with your counselor
          or on the awarding body&apos;s own site before you plan around it.
        </Lede>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {flagshipScholarships.map((s) => {
            const country = s.countrySlug ? countries.find((c) => c.slug === s.countrySlug) : undefined;
            return (
              <li key={s.name}>
                <Card className="flex h-full flex-col">
                  {country ? (
                    <Badge tone="line">
                      <Flag code={country.flag} className="mr-1 h-[0.72rem]" />
                      {country.name}
                    </Badge>
                  ) : (
                    <Badge tone="line">All destinations</Badge>
                  )}
                  <H3 className="mt-3">{s.name}</H3>
                  <p className="mt-1.5 text-[0.79rem] font-medium uppercase tracking-wide text-sky">{s.who}</p>
                  <p className="mt-3 flex-1 text-[0.89rem] leading-6 text-ink-soft">{s.body}</p>
                  {country ? (
                    <Link
                      href={`/${country.slug}#scholarships`}
                      className="mt-4 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-navy hover:text-sky"
                    >
                      More {country.name} scholarships <ArrowRight />
                    </Link>
                  ) : null}
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="mist">
        <Eyebrow>By country</Eyebrow>
        <H2>Scholarship Guides for Each Destination</H2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/${c.slug}#scholarships`}
                data-tap
                className="group flex items-center justify-between gap-3 rounded-[12px] border border-line bg-white px-4 py-4 text-[0.91rem] font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-sky hover:shadow-[var(--shadow-card)]"
              >
                <span className="flex items-center gap-2.5">
                  <Flag code={c.flag} className="h-[0.85rem]" />
                  Scholarships in {inSentence(c)}
                </span>
                <ArrowRight className="shrink-0 text-ink-mute transition-colors group-hover:text-sky" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Eyebrow>How we help</Eyebrow>
        <H2>What Scholarship Support Actually Means</H2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { t: "We track the windows", b: "GKS opens in February. Stipendium Hungaricum closes in January. Finland's round runs for a few weeks. We tell you which ones are still open for your intake." },
            { t: "We tell you what you can win", b: "A partial fee waiver is realistic for most students with good results. A fully funded award is not, unless your profile fits. We say which is which." },
            { t: "We prepare the application", b: "Motivation letters, reference letters, document legalisation and the submission itself, to the deadline rather than after it." },
          ].map((x) => (
            <li key={x.t}>
              <Card className="h-full border-t-[3px] border-t-orange">
                <H3>{x.t}</H3>
                <p className="mt-2.5 text-[0.89rem] leading-6 text-ink-soft">{x.b}</p>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href="/book-counseling" size="lg">Check which scholarships you qualify for <ArrowRight /></Button>
        </div>
      </Section>
      <CtaBand source="scholarships" />

    </>
  );
}
