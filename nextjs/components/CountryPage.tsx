import Link from "next/link";
import type { Country, Faq } from "@/lib/data/types";
import { inSentence, europeanCountries } from "@/lib/data/countries";
import { courses } from "@/lib/data/courses";
import { services, eventsForCountry, storiesForCountry } from "@/lib/data/content";
import { brand, brandStats, accreditations } from "@/lib/site";
import {
  Section, Container, Eyebrow, H2, H3, Lede, Button, Card, LinkCard,
  ArrowRight, Badge, StatBlock, AccreditationRow, SourceNote, Photo,
} from "./ui";
import { TrustBar } from "./TrustBar";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { JumpLinks } from "./JumpLinks";
import { FactTabs } from "./FactTabs";
import { Accordion } from "./Accordion";
import { CountrySearch } from "./CountrySearch";
import { LeadForm } from "./LeadForm";
import { Reveal } from "./Reveal";
import { CourseCard, EventCard, StoryCard } from "./cards";
import { countryPhoto, photoFor } from "@/lib/data/images";
import Image from "next/image";
import { Flag } from "@/components/Flag";
import { InYourCurrency } from "@/components/InYourCurrency";

/**
 * The 22-section country page template (plan, p.8). All 13 country pages
 * render through this component, so a change to the structure happens once.
 */

const SECTIONS = [
  { id: "why", label: "Why study here" },
  { id: "key-facts", label: "Key facts" },
  { id: "services", label: "Our services" },
  { id: "courses", label: "Popular courses" },
  { id: "universities", label: "Top universities" },
  { id: "cost", label: "Cost of studying" },
  { id: "visa", label: "Visa process" },
  { id: "intakes", label: "Intakes" },
  { id: "scholarships", label: "Scholarships" },
  { id: "jobs", label: "Jobs after study" },
  { id: "cities", label: "Student cities" },
  { id: "events", label: "Events" },
  { id: "faqs", label: "FAQs" },
];

/**
 * Four FAQs generated from the country's own data, appended to the written
 * ones so every page reaches the 10–12 the plan asks for and the answers can
 * never drift from the figures shown above them.
 */
export function derivedFaqs(c: Country): Faq[] {
  const name = inSentence(c);
  const cheapest = c.costs[0];
  return [
    {
      q: `How much does it cost to study in ${name}?`,
      a: `${cheapest.level} costs ${cheapest.tuition}. Living costs run at ${c.livingCost.value}. Both figures are ${c.livingCost.year ?? "current"} estimates and should be confirmed against ${c.livingCost.source ?? "the official source"} before you budget.`,
    },
    {
      q: `How long does a ${name} student visa take?`,
      a: `${c.processingTime.value}. Source: ${c.processingTime.source ?? "the national immigration authority"}, ${c.processingTime.year ?? "current"}. Apply at least three to four months before your intake so a delay does not cost you the semester.`,
    },
    {
      q: `Can I work while studying in ${name}?`,
      a: `${c.partTimeWork.value}. Part-time work helps with living costs; it does not cover tuition, and any agent who tells you otherwise is setting you up for a refusal.`,
    },
    {
      q: `What are the intakes for ${name}?`,
      a: c.intakes
        .map((i) => `${i.name} starts in ${i.months} — ${i.applyBy.toLowerCase()}.`)
        .join(" "),
    },
  ];
}

export function CountryPage({ country: c }: { country: Country }) {
  const name = c.name;
  const inSent = inSentence(c);
  const isEurope = c.region === "europe";

  const crumbs: Crumb[] = isEurope
    ? [
        { name: "Study in Europe", href: "/study-in-europe" },
        { name, href: `/${c.slug}` },
      ]
    : [
        { name: "Study Destinations", href: "/study-abroad" },
        { name: `Study in ${name}`, href: `/${c.slug}` },
      ];

  const countryCourses = courses.filter((x) => x.countrySlug === c.slug);
  const countryEvents = eventsForCountry(c.slug);
  const upcoming = countryEvents.filter((e) => !e.past);
  const recent = countryEvents.filter((e) => e.past);
  const stories = storiesForCountry(c.slug);
  const faqs = [...c.faqs, ...derivedFaqs(c)];
  const otherEuropean = europeanCountries.filter((x) => x.slug !== c.slug);

  return (
    <>
      {/* 1. Hero — country photograph with the headline over it */}
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-navy-ink via-navy-deep to-navy text-white">
        <Image
          src={countryPhoto(c.slug)}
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
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink/55 to-transparent"
        />

        <Container className="relative py-11 sm:py-16 lg:py-20">
          <Breadcrumbs items={crumbs} light />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="flex items-center gap-2.5 text-[0.88rem] font-medium text-white/85">
                <Flag code={c.flag} className="h-[1.1rem] shrink-0" />
                Study in {inSent} from Bangladesh
              </p>
              <h1 className="mt-3 text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem] lg:text-[3rem]">
                Study in {name}: Fees, Intakes, Universities, Jobs
              </h1>
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-7 text-white/85">{c.intro}</p>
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

      {/* 3. Jump-link menu */}
      <JumpLinks items={SECTIONS} />

      {/* 4. Why study here */}
      <Section id="why">
        <Eyebrow>Why {inSent}</Eyebrow>
        <H2>Why Study in {name}?</H2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {c.whyCards.map((w, i) => (
            <li key={w.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <Card className="h-full border-t-[3px] border-t-orange">
                  <H3>{w.title}</H3>
                  <p className="mt-2.5 text-[0.9rem] leading-6 text-ink-soft">{w.body}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. Key facts */}
      <Section id="key-facts" tone="mist">
        <Eyebrow>At a glance</Eyebrow>
        <H2>Key Facts to Study in {name}</H2>
        <Lede>
          Every figure below carries the year it refers to and the official source it must be
          checked against.
        </Lede>
        <FactTabs
          groups={[
            { label: "Education", facts: c.education },
            { label: "Country Stats", facts: c.countryStats },
            { label: "Weather", facts: c.weather },
          ]}
        />
      </Section>

      {/* 6. Counseling form (no heading, plan p.8 section 6) */}
      <Section>
        <div className="grid gap-9 rounded-[16px] border border-line bg-white p-6 shadow-[var(--shadow-card)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-9">
          <div>
            <p className="rule-eyebrow text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-navy">
              Free counseling
            </p>
            <p className="mt-4 text-[1.35rem] font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[1.6rem]">
              Tell us your results and we will tell you what {inSent} can offer you.
            </p>
            <p className="mt-3 text-[0.94rem] leading-7 text-ink-soft">
              A counselor who works on {inSent} every day will call you within one working day.
              No fee, and no obligation to apply.
            </p>
          </div>
          <LeadForm
            fields={["name", "phone", "intake", "startYear", "level"]}
            cta="Start My Free Counseling"
            source={`country-${c.slug}`}
            defaultCountry={c.slug}
          />
        </div>
      </Section>

      {/* 7. Our services for this country */}
      <Section id="services" tone="mist">
        <Eyebrow>Support</Eyebrow>
        <H2>Our Services for {name}</H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <LinkCard href={`/services#${s.slug}`} className="h-full">
                <H3>{s.title}</H3>
                <p className="mt-2 text-[0.88rem] leading-6 text-ink-soft">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-navy group-hover:text-sky">
                  Know More <ArrowRight />
                </span>
              </LinkCard>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. Popular courses */}
      <Section id="courses">
        <Eyebrow>Subjects</Eyebrow>
        <H2>Popular Courses in {name}</H2>
        <Lede>
          The subjects Bangladeshi students apply for most in {inSent}. Each one opens the Course
          Finder filtered to {inSent}.
        </Lede>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.popularSubjects.map((s) => (
            <li key={s}>
              <Link
                href={`/find-a-course?country=${c.slug}&subject=${encodeURIComponent(s)}`}
                data-tap
                className="group flex h-full items-center justify-between gap-3 rounded-[12px] border border-line bg-white px-4 py-4 text-[0.9rem] font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-sky hover:shadow-[var(--shadow-card)]"
              >
                {s}
                <ArrowRight className="shrink-0 text-ink-mute transition-colors group-hover:text-sky" />
              </Link>
            </li>
          ))}
        </ul>

        {/* 9. Course search widget */}
        <div className="mt-12">
          <H2 className="mt-0 text-[1.45rem] sm:text-[1.7rem]">Find Your Course in {name}</H2>
          <CountrySearch countrySlug={c.slug} countryName={name} />

          {countryCourses.length ? (
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {countryCourses.slice(0, 3).map((course) => (
                <li key={course.slug}>
                  <CourseCard course={course} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Section>

      {/* 10. Top universities */}
      <Section id="universities" tone="mist">
        <Eyebrow>Institutions</Eyebrow>
        <H2>Top Universities in {name}</H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.universities.map((u) => (
            <li key={u.name}>
              <Card className="h-full">
                <H3>{u.name}</H3>
                <p className="mt-1.5 text-[0.84rem] text-ink-mute">{u.city}</p>
                {u.ranking ? (
                  <>
                    <p className="mt-3 text-[0.88rem] leading-6 text-ink-soft">{u.ranking}</p>
                    <SourceNote year={u.rankingYear} source={u.rankingSource} />
                  </>
                ) : null}
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* 11. Cost of studying */}
      <Section id="cost">
        <Eyebrow>Money</Eyebrow>
        <H2>Cost of Studying in {name}</H2>
        <Lede>
          Tuition varies by institution and program. Use these ranges to plan, then confirm the
          exact fee on the offer letter.
        </Lede>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="overflow-hidden rounded-[12px] border border-line">
            <table className="w-full text-left text-[0.91rem]">
              <caption className="sr-only">Tuition ranges by study level in {name}</caption>
              <thead className="bg-mist text-[0.78rem] uppercase tracking-wider text-ink-mute">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Study level</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Tuition ({c.currency.code})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-white">
                {c.costs.map((row) => (
                  <tr key={row.level}>
                    <th scope="row" className="px-5 py-4 font-medium text-ink">
                      {row.level}
                      {row.note ? (
                        <span className="mt-1 block text-[0.8rem] font-normal text-ink-mute">{row.note}</span>
                      ) : null}
                    </th>
                    <td className="px-5 py-4 align-top font-semibold text-navy">
                      {row.tuition}
                      <InYourCurrency text={row.tuition} from={c.currency.code} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Card className="h-fit bg-sky-soft">
            <H3>Living costs</H3>
            <p className="mt-2.5 text-[0.93rem] leading-7 text-ink-soft">
              {c.livingCost.value}
              <InYourCurrency text={c.livingCost.value} from={c.currency.code} />
            </p>
            <SourceNote year={c.livingCost.year} source={c.livingCost.source} />
            <p className="mt-4 border-t border-sky/25 pt-4 text-[0.86rem] leading-6 text-ink-soft">
              Ask your counselor for the figure in BDT at today&apos;s rate. We work it out with you
              in the session so the number you take home is the one your family will plan with.
            </p>
          </Card>
        </div>
      </Section>

      {/* 12. Visa process */}
      <Section id="visa" tone="mist">
        <Eyebrow>Visa</Eyebrow>
        <H2>{name} Student Visa Process</H2>
        <Lede>{c.visaName}. Five steps, and the order matters.</Lede>

        <div className="mt-8 grid gap-7 lg:grid-cols-[1.15fr_0.85fr]">
          <ol className="space-y-3">
            {c.visaSteps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.04}>
                  <Card className="flex gap-4">
                    <span
                      aria-hidden
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-[0.82rem] font-bold text-white"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <H3>{step.title.replace(/^\d+\.\s*/, "")}</H3>
                      <p className="mt-1.5 text-[0.89rem] leading-6 text-ink-soft">{step.body}</p>
                    </div>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="space-y-4">
            <Card>
              <H3>Documents you will need</H3>
              <ul className="mt-3 space-y-2">
                {c.visaDocuments.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-[0.87rem] leading-6 text-ink-soft">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden className="mt-1 shrink-0 text-sky">
                      <path d="m3.5 8.4 2.6 2.6 6.4-6.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {d}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="border-l-[3px] border-l-orange">
              <H3>Proof of funds</H3>
              <p className="mt-2 text-[0.89rem] leading-6 text-ink-soft">{c.proofOfFunds.value}</p>
              <SourceNote year={c.proofOfFunds.year} source={c.proofOfFunds.source} />
              <p className="mt-4 border-t border-line pt-3 text-[0.89rem] leading-6 text-ink-soft">
                <span className="font-semibold text-ink">Processing time: </span>
                {c.processingTime.value}
              </p>
              <SourceNote year={c.processingTime.year} source={c.processingTime.source} />
            </Card>
          </div>
        </div>
      </Section>

      {/* 13. Intakes */}
      <Section id="intakes">
        <Eyebrow>Timing</Eyebrow>
        <H2>Upcoming Intakes in {name}</H2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {c.intakes.map((i) => (
            <li key={i.name}>
              <Card className="h-full">
                <Badge tone="orange">{i.months}</Badge>
                <H3 className="mt-3">{i.name} intake</H3>
                <p className="mt-2 text-[0.89rem] font-medium text-navy">{i.applyBy}</p>
                {i.note ? <p className="mt-2 text-[0.87rem] leading-6 text-ink-soft">{i.note}</p> : null}
              </Card>
            </li>
          ))}
        </ul>

        <Card className="mt-6">
          <H3>English requirement</H3>
          <p className="mt-2 text-[0.91rem] leading-7 text-ink-soft">{c.englishRequirement}</p>
          {c.noIeltsOption ? (
            <p className="mt-3 border-t border-line pt-3 text-[0.89rem] leading-6 text-ink-soft">
              <span className="font-semibold text-ink">Without IELTS: </span>
              {c.noIeltsOption}
            </p>
          ) : null}
        </Card>
      </Section>

      {/* 14. Scholarships */}
      <Section id="scholarships" tone="mist">
        <Eyebrow>Funding</Eyebrow>
        <H2>Scholarships in {name} for Bangladeshi Students</H2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {c.scholarships.map((s) => (
            <li key={s.name}>
              <Card className="h-full">
                <H3>{s.name}</H3>
                <p className="mt-1.5 text-[0.8rem] font-medium uppercase tracking-wide text-sky">{s.who}</p>
                <p className="mt-3 text-[0.89rem] leading-6 text-ink-soft">{s.body}</p>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <Button href="/scholarships" variant="ghost">
            All scholarships across our destinations <ArrowRight />
          </Button>
        </div>
      </Section>

      {/* 15. Jobs and career */}
      <Section id="jobs">
        <Eyebrow>After graduation</Eyebrow>
        <H2>Jobs and Career After Graduation</H2>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <Card>
            <H3>In-demand sectors</H3>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {c.jobSectors.map((s) => (
                <li key={s}>
                  <Badge tone="sky">{s}</Badge>
                </li>
              ))}
            </ul>
          </Card>

          <div className="space-y-4">
            <Card>
              <H3>Work during study</H3>
              <p className="mt-2 text-[0.9rem] leading-6 text-ink-soft">{c.partTimeWork.value}</p>
              <SourceNote year={c.partTimeWork.year} source={c.partTimeWork.source} />
            </Card>
            <Card className="border-l-[3px] border-l-sky">
              <H3>Post-study work rights</H3>
              <p className="mt-2 text-[0.9rem] leading-6 text-ink-soft">{c.postStudyWork.value}</p>
              <SourceNote year={c.postStudyWork.year} source={c.postStudyWork.source} />
            </Card>
          </div>
        </div>
      </Section>

      {/* 16. Student cities */}
      <Section id="cities" tone="mist">
        <Eyebrow>Where to live</Eyebrow>
        <H2>Top Student Cities in {name}</H2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.cities.map((city) => (
            <li key={city.name}>
              <article className="h-full overflow-hidden rounded-[12px] border border-line bg-white shadow-[var(--shadow-card)]">
                <Photo
                  seed={`${c.slug}-${city.name}`}
                  src={photoFor(`${c.slug}-${city.name}`)}
                  alt={`${city.name}, ${name}`}
                  ratio="aspect-[16/10]"
                  rounded="rounded-t-[12px]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="p-6">
                  <H3>{city.name}</H3>
                  <p className="mt-2 text-[0.87rem] leading-6 text-ink-soft">{city.body}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      {/* 17. Student life */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <Photo
            seed={`${c.slug}-life`}
            src={photoFor(`${c.slug}-life`)}
            alt={`Student life in ${inSent}`}
            ratio="aspect-[4/3]"
            rounded="rounded-[14px]"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          <div>
            <Eyebrow>Settling in</Eyebrow>
            <H2>Student Life in {name}</H2>
            <p className="mt-4 text-[1rem] leading-8 text-ink-soft">{c.studentLife}</p>
            <div className="mt-6">
              <Button href="/book-counseling" variant="ghost">
                Ask a counselor about {inSent} <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 18. Events */}
      <Section id="events" tone="mist">
        <Eyebrow>Meet us</Eyebrow>
        <H2>Upcoming and Recent {name} Events</H2>
        {upcoming.length || recent.length ? (
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {[...upcoming, ...recent].slice(0, 3).map((e) => (
              <li key={e.slug}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
        ) : (
          <Card className="mt-8">
            <p className="text-[0.92rem] text-ink-soft">
              No {name} events are scheduled right now.{" "}
              <Link href="/events" className="font-semibold text-navy underline underline-offset-4">
                See all upcoming events
              </Link>{" "}
              or book a counseling session instead.
            </p>
          </Card>
        )}
      </Section>

      {/* 19. Testimonials — the plan asks for this section on every country
          page (p.8 §19). Where no student from this country has given written
          consent yet, the section still stands and says so plainly rather
          than borrowing another country's story or quietly disappearing. */}
      <Section>
        <Eyebrow>Students</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2>What Our {name} Students Say</H2>
          <Button href="/success-stories" variant="ghost">
            See All Success Stories <ArrowRight />
          </Button>
        </div>
        {stories.length ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stories.map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} />
              </li>
            ))}
          </ul>
        ) : (
          <Card className="mt-8">
            <p className="text-[0.97rem] leading-7 text-ink-soft">
              Every story we publish is a real student who gave us written permission to
              use their name and result, so this page shows {inSent} stories only once a{" "}
              {name} student has signed that consent. Ask your counselor about recent{" "}
              {name} files in your session — they can talk you through cases like yours.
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

      {/* 20. Why Maximus */}
      <Section tone="navy">
        <Eyebrow light>Why us</Eyebrow>
        <H2 className="text-white">Why Maximus?</H2>
        <Lede className="text-white/70">
          Since {brand.since}, {brand.visaSuccess} students have received their visas through our
          offices. {inSent} is one of {brand.destinationsCount} destinations we handle end to end.
        </Lede>
        <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {brandStats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <StatBlock value={s.value} label={s.label} light />
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-9">
          <AccreditationRow items={accreditations} light />
        </div>
      </Section>

      {/* 21. CTA repeat */}
      <section className="bg-orange">
        <Container className="py-12 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-6 text-white lg:flex-row lg:items-center">
            <div>
              <h2 className="text-[1.6rem] font-semibold leading-snug tracking-[-0.025em] sm:text-[2rem]">
                Book Your Free Study Abroad Counseling
              </h2>
              <p className="mt-3 max-w-xl text-[0.98rem] leading-7 text-white/85">
                Bring your transcripts. Leave with a shortlist for {inSent}, the real cost, and a
                timeline that works backwards from your intake.
              </p>
            </div>
            <Button href="/book-counseling" variant="white" size="lg" className="shrink-0">
              Book Counseling <ArrowRight />
            </Button>
          </div>
        </Container>
      </section>

      {/* 22. FAQs */}
      <Section id="faqs">
        <Eyebrow>Questions</Eyebrow>
        <H2>Study in {name} FAQs</H2>
        <div className="mt-8 max-w-4xl">
          <Accordion items={faqs} />
        </div>
      </Section>

      {/* European pages link back to the hub and across to the other six */}
      {isEurope ? (
        <Section tone="mist">
          <Eyebrow>Europe</Eyebrow>
          <H2>Explore Other European Countries</H2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherEuropean.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/${o.slug}`}
                  data-tap
                  className="group flex items-center justify-between gap-3 rounded-[12px] border border-line bg-white px-4 py-4 transition-all hover:-translate-y-0.5 hover:border-sky hover:shadow-[var(--shadow-card)]"
                >
                  <span className="flex items-center gap-2.5 text-[0.93rem] font-medium text-ink">
                    <Flag code={o.flag} className="h-[0.85rem] shrink-0" />
                    Study in {o.theName ?? o.name}
                  </span>
                  <ArrowRight className="shrink-0 text-ink-mute transition-colors group-hover:text-sky" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Button href="/study-in-europe" variant="ghost">
              Back to Study in Europe <ArrowRight />
            </Button>
          </div>
        </Section>
      ) : null}
    </>
  );
}
