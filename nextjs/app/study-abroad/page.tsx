import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { countries, coreCountries, europeanCountries, inSentence } from "@/lib/data/countries";
import {
  Section, Eyebrow, H2, H3, Lede, Button, ArrowRight, Badge,
} from "@/components/ui";
import { CountryCard } from "@/components/cards";
import { TrustBar } from "@/components/TrustBar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/ui";
import { JsonLd, webPageSchema } from "@/components/Schema";
import { CtaBand } from "@/components/CtaBand";
import { Flag } from "@/components/Flag";

const TITLE = "Study Abroad Destinations: Compare 2027";
const DESCRIPTION =
  "Compare study abroad destinations from Bangladesh: tuition, living costs, intakes, visa steps and post-study work across 13 countries. Free advice.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/study-abroad",
});

export default function StudyAbroadPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/study-abroad", title: TITLE, description: DESCRIPTION })} />

      <div className="bg-navy-deep text-white">
        <Container className="py-11 sm:py-14">
          <Breadcrumbs items={[{ name: "Study Destinations", href: "/study-abroad" }]} light />
          <h1 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[2.4rem]">
            Compare Study Abroad Destinations
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-7 text-white/75">
            Thirteen destinations across four continents. Each one has different fees, different
            work rights and a different visa. Start with the comparison table, then open the
            country page for the detail and the official sources.
          </p>
        </Container>
      </div>

      <TrustBar />

      <Section>
        <Eyebrow>At a glance</Eyebrow>
        <H2>Every Destination, Side by Side</H2>
        <Lede>
          Indicative figures only. Each country page carries the year and the official source
          behind every number.
        </Lede>

        <div className="mt-8 overflow-x-auto rounded-[12px] border border-line bg-white">
          <table className="w-full min-w-[44rem] text-left text-[0.87rem]">
            <caption className="sr-only">
              Tuition, living costs, intakes, part-time work and post-study stay by country
            </caption>
            <thead className="bg-mist text-[0.74rem] uppercase tracking-wider text-ink-mute">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Country</th>
                <th scope="col" className="px-4 py-3 font-semibold">Tuition from</th>
                <th scope="col" className="px-4 py-3 font-semibold">Living cost</th>
                <th scope="col" className="px-4 py-3 font-semibold">Intakes</th>
                <th scope="col" className="px-4 py-3 font-semibold">Post-study stay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {countries.map((c) => (
                <tr key={c.slug} className="align-top">
                  <th scope="row" className="px-4 py-4 font-semibold text-navy">
                    <Link href={`/${c.slug}`} className="hover:underline">
                      <Flag code={c.flag} className="mr-1.5 h-[0.72rem]" />
                      {c.name}
                    </Link>
                    {c.region === "europe" ? (
                      <span className="mt-1.5 block">
                        <Badge tone="line">Europe</Badge>
                      </span>
                    ) : null}
                  </th>
                  <td className="px-4 py-4 text-ink-soft">{c.costs[0].tuition}</td>
                  <td className="px-4 py-4 text-ink-soft">{c.livingCost.value.split(";")[0]}</td>
                  <td className="px-4 py-4 text-ink-soft">{c.intakes.map((i) => i.months).join(", ")}</td>
                  <td className="px-4 py-4 text-ink-soft">{c.postStudyWork.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="mist">
        <Eyebrow>Main destinations</Eyebrow>
        <H2>Where Do You Want to Study?</H2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreCountries.map((c) => (
            <li key={c.slug}>
              <CountryCard country={c} />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Eyebrow>Europe</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <H2>Seven European Countries</H2>
            <Lede>
              Low or no tuition, Schengen access and English-taught degrees. Start with the hub
              page if you have not decided between them.
            </Lede>
          </div>
          <Button href="/study-in-europe" variant="ghost">
            Study in Europe hub <ArrowRight />
          </Button>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {europeanCountries.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/${c.slug}`}
                data-tap
                className="group flex h-full flex-col rounded-[12px] border border-line bg-white px-5 py-5 transition-all hover:-translate-y-0.5 hover:border-sky hover:shadow-[var(--shadow-card)]"
              >
                <H3 className="flex items-center gap-2.5">
                  <Flag code={c.flag} className="h-[0.88rem]" />
                  Study in {inSentence(c)}
                </H3>
                <p className="mt-2 flex-1 text-[0.86rem] leading-6 text-ink-soft">{c.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-navy group-hover:text-sky">
                  Explore <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section className="bg-orange">
        <Container className="py-12 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-6 text-white lg:flex-row lg:items-center">
            <div>
              <h2 className="text-[1.6rem] font-semibold leading-snug tracking-[-0.025em] sm:text-[2rem]">
                Still deciding between countries?
              </h2>
              <p className="mt-3 max-w-xl text-[0.98rem] leading-7 text-white/85">
                That is exactly what the first session is for. Bring your results and your budget.
              </p>
            </div>
            <Button href="/book-counseling" variant="white" size="lg" className="shrink-0">
              Book Counseling <ArrowRight />
            </Button>
          </div>
        </Container>
      </section>
      <CtaBand source="study-abroad" />

    </>
  );
}
