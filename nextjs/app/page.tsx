import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { brand, brandStats, accreditations } from "@/lib/site";
import { destinationCards } from "@/lib/data/destinations";
import { services, upcomingEvents, successStories, mediaItems } from "@/lib/data/content";
import { courses } from "@/lib/data/courses";
import { countries } from "@/lib/data/countries";
import { offices } from "@/lib/data/offices";
import { postsByDate } from "@/lib/data/posts";
import { img, partnerLogos, countryGraphic } from "@/lib/data/images";
import Image from "next/image";
import {
  Section, Container, Eyebrow, H2, H3, Lede, Button, Card, LinkCard,
  ArrowRight, StatBlock, AccreditationRow, Photo,
} from "@/components/ui";
import { CountryEmblem, CourseCard, EventCard, StoryCard, MediaCard, PostCard } from "@/components/cards";
import { HeroSearch } from "@/components/HeroSearch";
import { GeoChip } from "@/components/GeoChip";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { JsonLd, webPageSchema } from "@/components/Schema";

const DESCRIPTION =
  "Free study abroad counseling from Bangladesh for Canada, South Korea, Europe, Australia, Malaysia, New Zealand and the UK. Since 2014, 3,100 visas.";

export const metadata: Metadata = buildMetadata({
  title: "Study Abroad Consultant in Bangladesh",
  description: DESCRIPTION,
  path: "/",
});

/** The ticker under the hero. Figures come from the content data, never typed
 *  twice, so they cannot drift from the rest of the site. */
const TICKER = [
  { n: `${countries.length}`, label: "destinations" },
  { n: `${offices.length}`, label: "offices across Bangladesh" },
  { n: `${courses.length}+`, label: "courses listed" },
  { n: "Free", label: "counseling, admission and visa support" },
  { n: `Since ${brand.since}`, label: "serving students" },
];

export default function HomePage() {
  const featured = courses.filter((c) => c.scholarshipAvailable).slice(0, 4);
  const news = postsByDate.slice(0, 4);

  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/",
          title: "Study Abroad Consultant in Bangladesh",
          description: DESCRIPTION,
        })}
      />

      {/* 2. Hero — full-bleed photograph with the headline over it */}
      <section className="mx-hero">
        <div className="mx-shot">
          <Image
            src={img.hero}
            alt="Maximus students celebrating at graduation"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <p className="mx-shot-cap">Graduation day · students we placed, now abroad</p>
        </div>

        <Container className="mx-hero-in">
          <div>
            <p className="mx-eyebrow-hero">
              <span className="mx-bn">স্বাগতম</span>
              <i>·</i>Est. {brand.since}
              <i>·</i>Dhaka
            </p>

            <h1>
              Study abroad from Bangladesh,
              <br />
              <em>made simple</em>
            </h1>

            <p className="mx-sub">
              Course selection to visa, under one roof — carried by counselors who file
              these applications every week. Free, because universities pay us, not you.
            </p>

            <GeoChip />

            <div className="mx-hero-cta">
              <Link href="/book-counseling" className="mx-btn mx-btn-primary">
                Start Your Journey <ArrowRight />
              </Link>
              <Link href="/study-abroad" className="mx-btn mx-btn-glass">
                Explore our destinations
              </Link>
            </div>

            <div className="mx-trust">
              <span className="mx-lbl">Accredited by</span>
              <ul>
                {accreditations.map((a) => (
                  <li key={a.short} title={a.name}>
                    {a.short}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <HeroSearch />
        </Container>

        <div className="mx-scrollcue" aria-hidden>
          <i />
          Scroll
        </div>
      </section>

      {/* The ticker: the numbers that matter, moving, straight under the hero. */}
      <div className="mx-statstrip">
        <div className="mx-statstrip-rail">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {TICKER.map((t) => (
                <li key={t.label}>
                  <b>{t.n}</b> {t.label}
                  <span className="mx-sep" aria-hidden> ◆ </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Quick routes — the three promo cards from the current site.
          Not one of the plan's numbered sections; it is the device that makes
          the current home page work, so it sits between the hero and the
          About block. Delete this section to follow the plan exactly. */}
      <section className="relative z-10 pt-14 pb-2 sm:pt-16">
        <Container>
          <ul className="grid gap-5 md:grid-cols-3">
            {[
              {
                t: "Find the right course for you",
                b: "Search 80 programs across thirteen destinations by level, subject, intake and fee.",
                href: "/find-a-course",
                cta: "Explore courses",
                src: img.people[0],
              },
              {
                t: "Explore top universities for you",
                b: "Rankings, entry requirements and what each institution actually asks of you.",
                href: "/study-abroad",
                cta: "Explore destinations",
                src: img.people[1],
              },
              {
                t: "Scholarship and visa support",
                b: "The awards you qualify for, and the financial documents that decide the visa.",
                href: "/services",
                cta: "Explore services",
                src: img.people[2],
              },
            ].map((card, i) => (
              <li key={card.t}>
                <Reveal delay={i * 0.06} className="h-full">
                  <Link
                    href={card.href}
                    data-tap
                    className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-white shadow-[var(--shadow-lift)] transition-all duration-200 hover:-translate-y-1 hover:border-sky"
                  >
                    <Photo
                      seed={`promo-${i}`}
                      src={card.src}
                      alt=""
                      ratio="aspect-[16/9]"
                      rounded="rounded-t-[14px]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <H3>{card.t}</H3>
                      <p className="mt-2 flex-1 text-[0.88rem] leading-6 text-ink-soft">{card.b}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-navy group-hover:text-sky">
                        {card.cta} <ArrowRight />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. About + stats — the mission block from the current site, with its
          row of four photographs under it */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <Eyebrow>About Maximus</Eyebrow>
            <H2>Hello, We Are Maximus Education</H2>
            <Lede>
              We have been placing Bangladeshi students since {brand.since}. In that time{" "}
              {brand.visaSuccess} students have received their visas through our offices,
              across {brand.destinationsCount} destinations. We tell you in the first session
              what is realistic, and we say no when a plan will not work.
            </Lede>
            <div className="mt-7">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.13em] text-ink-mute">
                Accredited by
              </p>
              <div className="mt-3">
                <AccreditationRow items={accreditations} />
              </div>
            </div>
            <div className="mt-7">
              <Button href="/about" variant="ghost">
                Read our story <ArrowRight />
              </Button>
            </div>
          </div>

          <Reveal>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 rounded-[14px] border border-line bg-mist p-7">
              {brandStats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <StatBlock value={s.value} label={s.label} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Row of four photographs */}
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {img.people.slice(0, 4).map((src, i) => (
            <li key={src}>
              <Reveal delay={i * 0.05}>
                <Photo
                  seed={`mission-${i}`}
                  src={src}
                  alt="Maximus students and counselors"
                  ratio="aspect-[4/3]"
                  rounded="rounded-[12px]"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Destinations */}
      <Section tone="mist">
        <Eyebrow>Destinations</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <H2>Where Do You Want to Study?</H2>
            <Lede>
              Thirteen countries across seven guides, each with its own fees, intakes, work rights and visa rules.
              Open any one to see the current figures and their sources.
            </Lede>
          </div>
          <Button href="/study-abroad" variant="ghost">
            All destinations <ArrowRight />
          </Button>
        </div>

        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinationCards.map((d, i) => (
            <li key={d.href}>
              <Reveal delay={i * 0.04} className="h-full">
                <LinkCard href={d.href} className="flex h-full flex-col p-0">
                  <div className="relative">
                    <Photo
                      seed={d.seed}
                      src={d.photo}
                      alt={`Studying in ${d.name}`}
                      ratio="aspect-[16/10]"
                      rounded="rounded-t-[12px]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <CountryEmblem
                      country={{ slug: d.seed, name: d.name, flag: d.flag }}
                      graphic={countryGraphic(d.seed)}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 pt-7">
                    <p className="text-[1.05rem] font-semibold text-ink">
                      {d.name}
                    </p>
                    <p className="mt-2 flex-1 text-[0.87rem] leading-6 text-ink-soft">{d.blurb}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-navy group-hover:text-sky">
                      Explore <ArrowRight />
                    </span>
                  </div>
                </LinkCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5. Services */}
      <Section>
        <Eyebrow>What we do</Eyebrow>
        <H2>Services for Students</H2>
        <Lede>
          Counseling, admission and visa support are free. You pay universities and governments
          directly, never through us.
        </Lede>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={i * 0.03} className="h-full">
                <LinkCard href={`/services#${s.slug}`} className="h-full">
                  <span
                    aria-hidden
                    className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-sky-soft text-[0.85rem] font-bold text-navy"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <H3 className="mt-4">{s.title}</H3>
                  <p className="mt-2 text-[0.88rem] leading-6 text-ink-soft">{s.short}</p>
                </LinkCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 6. Process */}
      <Section tone="mist">
        <Eyebrow>The process</Eyebrow>
        <H2>How We Work</H2>
        <Lede>Three steps, nine to twelve months from first session to departure.</Lede>

        <ol className="mt-9 grid gap-5 md:grid-cols-3">
          {[
            { n: "01", t: "Consult", b: "A free 45-minute session. We look at your results, budget and plans, and give you a shortlist you can actually get into." },
            { n: "02", t: "Apply", b: "We prepare the applications, check every document, chase the admissions office, and get your offer and deposit sorted." },
            { n: "03", t: "Fly", b: "Financial documents, statement of purpose, biometrics and submission. Then the pre-departure briefing before you leave." },
          ].map((step, i) => (
            <li key={step.n}>
              <Reveal delay={i * 0.06} className="h-full">
                <Card className="h-full">
                  <span className="text-[2.1rem] font-semibold leading-none tracking-[-0.04em] text-sky/35">
                    {step.n}
                  </span>
                  <H3 className="mt-3">{step.t}</H3>
                  <p className="mt-2 text-[0.89rem] leading-6 text-ink-soft">{step.b}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* 7. Featured courses and universities */}
      <Section>
        <Eyebrow>Courses</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <H2>Discover Top Courses and Universities</H2>
            <Lede>
              A sample from the Course Finder. Filter by destination, level, subject, intake and
              fee to see the rest.
            </Lede>
          </div>
          <Button href="/find-a-course" variant="ghost">
            View all <ArrowRight />
          </Button>
        </div>

        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 0.04} className="h-full">
                <CourseCard course={c} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8. Testimonials */}
      {successStories.length ? (
        <Section tone="mist">
          <Eyebrow>Students</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <H2>What Our Students Say</H2>
              <Lede>Every story here is published with the student&apos;s written consent.</Lede>
            </div>
            <Button href="/success-stories" variant="ghost">
              All success stories <ArrowRight />
            </Button>
          </div>

          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {successStories.slice(0, 4).map((s) => (
              <li key={s.slug}>
                <StoryCard story={s} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 9. Maximus in Media */}
      {mediaItems.length ? (
        <Section>
          <Eyebrow>Press</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <H2>Maximus in Media &amp; Press</H2>
              <Lede>Television, newspaper and online coverage of our students and our work.</Lede>
            </div>
            <Button href="/media" variant="ghost">
              View All Media Coverage <ArrowRight />
            </Button>
          </div>

          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mediaItems.slice(0, 3).map((m) => (
              <li key={m.slug}>
                <MediaCard item={m} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 10. Events */}
      {upcomingEvents.length ? (
        <Section tone="mist">
          <Eyebrow>Events</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <H2>Upcoming Study Abroad Events</H2>
              <Lede>Spot assessments, seminars and fairs across our offices and online.</Lede>
            </div>
            <Button href="/events" variant="ghost">
              See All Events <ArrowRight />
            </Button>
          </div>

          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {upcomingEvents.slice(0, 3).map((e) => (
              <li key={e.slug}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 11. News */}
      <Section>
        <Eyebrow>Blog</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <H2>News and Updates</H2>
            <Lede>
              Guides written and reviewed by our counselors, with the official source behind
              every figure.
            </Lede>
          </div>
          <Button href="/blog" variant="ghost">
            All articles <ArrowRight />
          </Button>
        </div>

        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {news.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </Section>

      {/* 12. CTA band — photograph with an orange wash over it */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-orange-deep via-orange to-orange-deep">
        <Image
          src={img.ctaBand}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-orange/88 mix-blend-multiply" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-navy-ink/35" />

        <Container className="py-16 lg:py-20">
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_0.85fr] lg:gap-14">
            <div className="text-white">
              <p className="rule-eyebrow text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/85">
                Free counseling
              </p>
              <h2 className="mt-4 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[2.5rem]">
                Get Free Counseling Today
              </h2>
              <p className="mt-4 max-w-lg text-[1.02rem] leading-7 text-white/90">
                Leave your number and a counselor will call you within one working day. Bring
                your results to the session and you will leave with a shortlist, not a brochure.
              </p>
              <ul className="mt-6 space-y-2.5 text-[0.94rem] text-white/90">
                {["No fee for counseling, admission or visa guidance", "Offices in Dhaka, Chattogram and Sylhet", "Office visit or virtual session"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className="mt-0.5 shrink-0">
                      <circle cx="9" cy="9" r="8" fill="rgba(255,255,255,0.28)" />
                      <path d="m5.6 9.2 2.2 2.2 4.6-4.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] bg-navy-ink/85 p-6 shadow-[0_24px_60px_-24px_rgba(5,24,40,0.9)] backdrop-blur-sm">
              <LeadForm
                fields={["name", "phone", "country"]}
                cta="Book Counseling"
                source="home-cta-band"
                tone="dark"
                columns={1}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 13. Partners */}
      <Section>
        <Eyebrow>Partners</Eyebrow>
        <H2>Our Partner Universities</H2>
        <Lede>
          Institutions we work with directly across our thirteen destinations.
        </Lede>

        <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {partnerLogos.map((src, i) => (
            <li
              key={src}
              className="flex h-24 items-center justify-center rounded-[10px] border border-line bg-white p-4 transition-shadow hover:shadow-[var(--shadow-card)]"
            >
              <span className="relative block h-full w-full">
                <Image
                  src={src}
                  alt={`Partner university ${i + 1}`}
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[0.86rem] text-ink-mute">
          Only institutions Maximus actually works with appear here.{" "}
          <Link href="/contact" className="font-semibold text-navy underline underline-offset-4">
            Ask us about a specific university
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
