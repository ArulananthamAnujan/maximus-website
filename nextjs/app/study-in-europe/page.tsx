import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { europeanCountries, inSentence } from "@/lib/data/countries";
import { courses } from "@/lib/data/courses";
import { eventsForCountry, storiesForCountry, flagshipScholarships } from "@/lib/data/content";
import { brand, brandStats, accreditations } from "@/lib/site";
import {
  Section, Container, Eyebrow, H2, H3, Lede, Button, Card, ArrowRight,
  StatBlock, AccreditationRow, Badge, Photo,
} from "@/components/ui";
import { TrustBar } from "@/components/TrustBar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JumpLinks } from "@/components/JumpLinks";
import { Accordion } from "@/components/Accordion";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { Flag } from "@/components/Flag";
import { CountryEmblem, EventCard, StoryCard } from "@/components/cards";
import { JsonLd, webPageSchema, faqSchema } from "@/components/Schema";
import { countryPhoto, countryGraphic, photoFor } from "@/lib/data/images";
import Image from "next/image";

const TITLE = "Study in Europe 2027: Low Tuition & Visa";
const DESCRIPTION =
  "Study in Europe from Bangladesh: tuition, living costs, intakes, Schengen visa steps, scholarships and work rights across 7 countries. Free advice.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/study-in-europe",
});

const SECTIONS = [
  { id: "why", label: "Why Europe" },
  { id: "compare", label: "Compare countries" },
  { id: "countries", label: "The 7 countries" },
  { id: "courses", label: "Popular courses" },
  { id: "scholarships", label: "Scholarships" },
  { id: "visa", label: "Schengen visa" },
  { id: "events", label: "Events" },
  { id: "faqs", label: "FAQs" },
];

const FAQS = [
  { q: "Which European country is cheapest for Bangladeshi students?", a: "Romania has the lowest combined tuition and living costs, with tuition from around EUR 2,000 a year. Lithuania and Hungary are close behind. Germany charges no tuition at public universities but has high living costs and a blocked account requirement." },
  { q: "Can I study in Europe for free?", a: "Public universities in Germany charge no tuition fee, and most Finnish universities award scholarships covering 50 to 100 percent of tuition. You still pay living costs in both cases, and Germany requires the full year funded in a blocked account before the visa." },
  { q: "Do I need IELTS for Europe?", a: "Germany, the Netherlands, Finland and Norway almost always require a recognised English test. Some universities in Romania, Lithuania and Hungary accept a Medium of Instruction letter or their own assessment. Get any waiver in writing from the admissions office." },
  { q: "Can I travel across Europe on a student residence permit?", a: "Yes. A residence permit from a Schengen country allows short stays in the rest of the zone, subject to the standard limits. All seven countries on this page are in the Schengen area." },
  { q: "Which European country gives the longest stay after graduation?", a: "Finland and the Netherlands are the most generous in practice: Finland gives a two-year post-study residence permit and the Netherlands a one-year orientation year with no employer sponsorship needed. Germany gives 18 months to find work." },
  { q: "What is a blocked account?", a: "A German requirement. You deposit one year of living costs into a special account before the visa and withdraw it in monthly instalments after you arrive. The amount is set annually, so confirm the current figure before transferring." },
  { q: "Can I work part time while studying in Europe?", a: "Yes in all seven countries, though the limits differ: Finland allows an average of 30 hours a week, Hungary up to 30, Germany 120 full days a year, and the Netherlands 16 hours in term time with an employer-held permit." },
  { q: "When should I apply for a September or October intake?", a: "Finland's main round opens in January and closes within weeks. The Netherlands closes most non-EU applications on 1 April or 1 May. Germany's deadline is 15 July but embassy appointments in Dhaka book out months ahead. Romania's Letter of Acceptance alone takes six to twelve weeks." },
  { q: "Are European degrees recognised in Bangladesh and elsewhere?", a: "Yes. All seven countries sit within the European Higher Education Area, so degrees follow the same framework and are recognised across the EU and widely beyond it." },
  { q: "Which European country is best for medicine in English?", a: "Hungary and Romania both teach medicine and dentistry in English at long-established universities, with EU-recognised degrees. Hungary costs more; Romania is the cheaper of the two. Both require an entrance test in biology and chemistry." },
];

export default function StudyInEuropePage() {
  const europeCourses = courses.filter((c) =>
    europeanCountries.some((e) => e.slug === c.countrySlug),
  );
  const europeEvents = europeanCountries.flatMap((c) => eventsForCountry(c.slug));
  const uniqueEvents = Array.from(new Map(europeEvents.map((e) => [e.slug, e])).values());
  const europeStories = europeanCountries.flatMap((c) => storiesForCountry(c.slug));
  const europeScholarships = flagshipScholarships.filter((s) =>
    europeanCountries.some((c) => c.slug === s.countrySlug),
  );
  const subjects = Array.from(new Set(europeCourses.map((c) => c.subject))).slice(0, 8);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/study-in-europe", title: TITLE, description: DESCRIPTION }),
          faqSchema(FAQS),
        ]}
      />

      {/* 1. Hero */}
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-navy-ink via-navy-deep to-navy text-white">
        <Image
          src={photoFor("study-in-europe")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-ink/93 via-navy-ink/78 to-navy-ink/45"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink/55 to-transparent" />

        <Container className="relative py-11 sm:py-16 lg:py-20">
          <Breadcrumbs items={[{ name: "Study in Europe", href: "/study-in-europe" }]} light />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="flex items-center gap-2.5 text-[0.88rem] font-medium text-white/85">
                <span aria-hidden className="text-[1.6rem] leading-none">🇪🇺</span>
                Seven countries, one application season
              </p>
              <h1 className="mt-3 text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem] lg:text-[3rem]">
                Study in Europe: Low Tuition, Schengen Access, Work Rights
              </h1>
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-7 text-white/85">
                Germany charges no tuition at public universities. Finland hands most of it back
                as scholarship. Romania and Lithuania cost less than almost anywhere in the EU.
                This page compares all seven side by side so you can see which one your budget
                and grades actually fit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button href="/book-counseling" size="lg" className="w-full sm:w-auto">
                Book Counseling <ArrowRight />
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* 2. Trust bar */}
      <TrustBar />

      {/* 3. Jump links */}
      <JumpLinks items={SECTIONS} />

      {/* 4. Why Europe */}
      <Section id="why">
        <Eyebrow>Why Europe</Eyebrow>
        <H2>Why Study in Europe?</H2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Low or no tuition", b: "Public universities in Germany charge nothing. Romania starts around EUR 2,000 a year. Finland awards most students a 50 to 100 percent scholarship." },
            { t: "Schengen travel", b: "A residence permit from any of these seven countries lets you travel across the Schengen zone for short stays." },
            { t: "English-taught programs", b: "The Netherlands teaches more degrees in English than any other non-English-speaking country, and the other six have grown fast." },
            { t: "Work during and after", b: "Part-time work in every country, and post-study permits from nine months in Hungary to two years in Finland." },
          ].map((w, i) => (
            <li key={w.t}>
              <Reveal delay={i * 0.05} className="h-full">
                <Card className="h-full border-t-[3px] border-t-orange">
                  <H3>{w.t}</H3>
                  <p className="mt-2.5 text-[0.89rem] leading-6 text-ink-soft">{w.b}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. Comparison table */}
      <Section id="compare" tone="mist">
        <Eyebrow>Side by side</Eyebrow>
        <H2>Compare European Study Destinations</H2>
        <Lede>
          Indicative ranges for Bangladeshi students. Confirm every figure against the official
          source listed on each country page before you budget.
        </Lede>

        <div className="mt-8 overflow-x-auto rounded-[12px] border border-line bg-white">
          <table className="w-full min-w-[46rem] text-left text-[0.87rem]">
            <caption className="sr-only">
              Tuition, living cost, English requirement, intakes, work hours and post-study stay
              in seven European countries
            </caption>
            <thead className="bg-mist text-[0.74rem] uppercase tracking-wider text-ink-mute">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Country</th>
                <th scope="col" className="px-4 py-3 font-semibold">Tuition</th>
                <th scope="col" className="px-4 py-3 font-semibold">Living cost</th>
                <th scope="col" className="px-4 py-3 font-semibold">English test</th>
                <th scope="col" className="px-4 py-3 font-semibold">Intakes</th>
                <th scope="col" className="px-4 py-3 font-semibold">Part-time work</th>
                <th scope="col" className="px-4 py-3 font-semibold">Post-study stay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {europeanCountries.map((c) => (
                <tr key={c.slug} className="align-top">
                  <th scope="row" className="px-4 py-4 font-semibold text-navy">
                    <Link href={`/${c.slug}`} className="hover:underline">
                      <span aria-hidden className="mr-1.5">{c.flag}</span>
                      {c.name}
                    </Link>
                  </th>
                  <td className="px-4 py-4 text-ink-soft">{c.costs[0].tuition}</td>
                  <td className="px-4 py-4 text-ink-soft">{c.livingCost.value.split(";")[0]}</td>
                  <td className="px-4 py-4 text-ink-soft">
                    {c.noIeltsOption ? "IELTS or MOI letter" : "IELTS required"}
                  </td>
                  <td className="px-4 py-4 text-ink-soft">
                    {c.intakes.map((i) => i.months).join(", ")}
                  </td>
                  <td className="px-4 py-4 text-ink-soft">{c.partTimeWork.value}</td>
                  <td className="px-4 py-4 text-ink-soft">{c.postStudyWork.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* 6. One section per country */}
      <Section id="countries">
        <Eyebrow>The seven</Eyebrow>
        <Lede>
          Every European destination we work with, with the figures that decide between
          them. Each one has a full page of its own.
        </Lede>
        <div className="mt-9 space-y-5">
          {europeanCountries.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.03}>
              <article className="grid gap-6 rounded-[14px] border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:grid-cols-[13rem_1fr] sm:p-6">
                <div className="relative">
                  <Photo
                    seed={c.slug}
                    src={countryPhoto(c.slug)}
                    alt={`Studying in ${inSentence(c)}`}
                    ratio="aspect-[4/3]"
                    rounded="rounded-[12px]"
                    sizes="(max-width: 640px) 100vw, 13rem"
                  />
                  <CountryEmblem country={c} graphic={countryGraphic(c.slug)} />
                </div>
                <div>
                  <h2 className="flex items-center gap-2.5 text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">
                    <Flag code={c.flag} className="h-[0.95rem]" />
                    Study in {inSentence(c)}
                  </h2>
                  <p className="mt-2 text-[0.91rem] leading-6 text-ink-soft">{c.blurb}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {(c.hubFacts ?? []).map((f) => (
                      <li key={f}>
                        <Badge tone="line">{f}</Badge>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <Button href={`/${c.slug}`} variant="ghost">
                      View Full Details <ArrowRight />
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 7. Counseling form */}
      <Section tone="mist">
        <div className="grid gap-9 rounded-[16px] border border-line bg-white p-6 shadow-[var(--shadow-card)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-9">
          <div>
            <p className="rule-eyebrow text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-navy">
              Free counseling
            </p>
            <p className="mt-4 text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[1.6rem]">
              Not sure which European country fits your budget?
            </p>
            <p className="mt-3 text-[0.94rem] leading-7 text-ink-soft">
              Tell us your results, your budget and your intake. A counselor will tell you which
              of the seven you can realistically get into, and which to leave off the list.
            </p>
          </div>
          <LeadForm
            fields={["name", "phone", "country", "level", "intake"]}
            cta="Start My Free Counseling"
            source="europe-hub"
          />
        </div>
      </Section>

      {/* 8. Popular courses */}
      <Section id="courses">
        <Eyebrow>Subjects</Eyebrow>
        <H2>Popular Courses in Europe</H2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((s) => (
            <li key={s}>
              <Link
                href={`/find-a-course?subject=${encodeURIComponent(s)}`}
                data-tap
                className="group flex h-full items-center justify-between gap-3 rounded-[12px] border border-line bg-white px-4 py-4 text-[0.9rem] font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-sky hover:shadow-[var(--shadow-card)]"
              >
                {s}
                <ArrowRight className="shrink-0 text-ink-mute transition-colors group-hover:text-sky" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <Button href="/find-a-course" variant="ghost">
            Open the Course Finder <ArrowRight />
          </Button>
        </div>
      </Section>

      {/* 9. Scholarships */}
      <Section id="scholarships" tone="mist">
        <Eyebrow>Funding</Eyebrow>
        <H2>Scholarships in Europe for Bangladeshi Students</H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {europeScholarships.map((s) => (
            <li key={s.name}>
              <Card className="h-full">
                <H3>{s.name}</H3>
                <p className="mt-1.5 text-[0.8rem] font-medium uppercase tracking-wide text-sky">{s.who}</p>
                <p className="mt-3 text-[0.89rem] leading-6 text-ink-soft">{s.body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* 10. Schengen visa process */}
      <Section id="visa">
        <Eyebrow>Visa</Eyebrow>
        <H2>Schengen Student Visa Process</H2>
        <Lede>
          Each country runs its own national visa, but the shape of the process is the same
          across all seven.
        </Lede>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Admission first", b: "No country issues a student visa without a formal admission letter, and Romania additionally needs a Letter of Acceptance from its Ministry of Education." },
            { t: "Prove the money", b: "Germany uses a blocked account, Norway a university deposit account, and the others a bank statement at a set monthly level. Fund it months ahead, never days." },
            { t: "Health insurance", b: "Every country requires cover valid for the full permit period before the visa is granted." },
            { t: "Accommodation", b: "Norway and several others want a signed housing contract in the application, so apply for student housing the day you are admitted." },
            { t: "Embassy appointment", b: "Book the moment you are admitted. German appointment slots in Dhaka are the common reason students miss an intake." },
            { t: "Register after arrival", b: "Collect your residence card and register your address within the period each country sets, usually one to three months." },
          ].map((s, i) => (
            <li key={s.t}>
              <Card className="h-full">
                <span
                  aria-hidden
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-[0.82rem] font-bold text-white"
                >
                  {i + 1}
                </span>
                <H3 className="mt-3">{s.t}</H3>
                <p className="mt-2 text-[0.88rem] leading-6 text-ink-soft">{s.b}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* 11. Events */}
      {uniqueEvents.length ? (
        <Section id="events" tone="mist">
          <Eyebrow>Meet us</Eyebrow>
          <H2>Upcoming and Recent Europe Events</H2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {uniqueEvents.slice(0, 3).map((e) => (
              <li key={e.slug}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 12. Testimonials — the section stands on its own (plan p.9 §12);
          with no consented Europe story yet it says so rather than vanishing. */}
      <Section>
        <Eyebrow>Students</Eyebrow>
        <H2>What Our Europe Students Say</H2>
        {europeStories.length ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {europeStories.slice(0, 4).map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} />
              </li>
            ))}
          </ul>
        ) : (
          <Card className="mt-8">
            <p className="text-[0.97rem] leading-7 text-ink-soft">
              We publish a student's story only once they have given written permission to
              use their name and result, so Europe stories appear here as those consents
              come in. Your counselor can talk you through recent European files in your
              session.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/success-stories" variant="ghost">
                Read all success stories <ArrowRight />
              </Button>
              <Button href="/book-counseling">
                Book free counseling <ArrowRight />
              </Button>
            </div>
          </Card>
        )}
      </Section>

      {/* Why Maximus */}
      <Section tone="navy">
        <Eyebrow light>Why us</Eyebrow>
        <H2 className="text-white">Why Maximus?</H2>
        <Lede className="text-white/70">
          Since {brand.since}, {brand.visaSuccess} students have received their visas through our
          offices across {brand.destinationsCount} destinations.
        </Lede>
        <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {brandStats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd><StatBlock value={s.value} label={s.label} light /></dd>
            </div>
          ))}
        </dl>
        <div className="mt-9">
          <AccreditationRow items={accreditations} light />
        </div>
      </Section>

      {/* 13. CTA */}
      <section className="bg-orange">
        <Container className="py-12 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-6 text-white lg:flex-row lg:items-center">
            <div>
              <h2 className="text-[1.6rem] font-semibold leading-snug tracking-[-0.025em] sm:text-[2rem]">
                Book Your Free Europe Counseling
              </h2>
              <p className="mt-3 max-w-xl text-[0.98rem] leading-7 text-white/85">
                One session, seven countries compared against your results and your budget.
              </p>
            </div>
            <Button href="/book-counseling" variant="white" size="lg" className="shrink-0">
              Book Counseling <ArrowRight />
            </Button>
          </div>
        </Container>
      </section>

      {/* 14. FAQs */}
      <Section id="faqs">
        <Eyebrow>Questions</Eyebrow>
        <H2>Study in Europe FAQs</H2>
        <div className="mt-8 max-w-4xl">
          <Accordion items={FAQS} />
        </div>
      </Section>
    </>
  );
}
