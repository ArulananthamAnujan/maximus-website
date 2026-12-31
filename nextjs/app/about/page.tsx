import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { brand, brandStats, accreditations } from "@/lib/site";
import { mediaItems, authors } from "@/lib/data/content";
import { offices } from "@/lib/data/offices";
import { PageHero } from "@/components/PageHero";
import { img, photoFor } from "@/lib/data/images";
import {
  Section, Eyebrow, H2, H3, Lede, Button, Card, ArrowRight,
  StatBlock, AccreditationRow, Photo, Avatar,
} from "@/components/ui";
import { MediaCard } from "@/components/cards";
import { JsonLd, webPageSchema } from "@/components/Schema";
import { CtaBand } from "@/components/CtaBand";

const TITLE = "About Maximus Education & Migration";
const DESCRIPTION =
  "Maximus Education & Migration has placed students since 2014, with 3,100 visa successes and offices in Australia, Bangladesh, Sri Lanka, China and more.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/about", title: TITLE, description: DESCRIPTION })} />
      <PageHero
        title="About Maximus Education & Migration"
        lede={`Serving students since ${brand.since}. ${brand.visaSuccessLabel} across ${brand.destinationsCount} destinations.`}
        crumbs={[{ name: "About", href: "/about" }]}
        photo={img.aboutGallery[0]}
      />

      <Section>
        <div className="grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <Eyebrow>Our story</Eyebrow>
            <H2>Our Story Since {brand.since}</H2>
            <div className="prose-mx mt-5 max-w-none text-[0.98rem]">
              <p>
                Maximus started in {brand.since} with one office and a simple position: tell
                students the truth in the first session, even when the truth is that their plan
                will not work.
              </p>
              <p>
                Twelve years later we run offices in six countries, from our head office in Melbourne, and we handle
                thirteen destinations end to end. {brand.visaSuccess} students have received their
                visas through us. Many came because a friend told them we had said no to
                something, and then explained what to do instead.
              </p>
              <p>
                We do not charge students for counseling, admission or visa guidance. We are paid
                by the institutions a student enrols with. That shapes one rule we hold to: if the
                right option for you is a university we do not represent, we say so.
              </p>
            </div>
          </div>
          <Photo
            seed="about-office"
            src={img.aboutGallery[1]}
            alt="Counseling at the Maximus Banani office"
            ratio="aspect-[4/3]"
            rounded="rounded-[14px]"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <Eyebrow>Mission</Eyebrow>
            <H2>What We Are Trying to Do</H2>
            <Lede>
              Make the route out of Bangladesh an informed decision rather than a gamble. A
              student who knows the real cost, the real odds and the real timeline makes a better
              choice than one handed a brochure.
            </Lede>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 rounded-[14px] border border-line bg-white p-7">
            {brandStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd><StatBlock value={s.value} label={s.label} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Photo gallery — the four-photo row from the current About page */}
      <Section>
        <Eyebrow>Inside Maximus</Eyebrow>
        <H2>Our Offices and Our Students</H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {img.aboutGallery.map((src, i) => (
            <li key={src}>
              <Photo
                seed={`about-gallery-${i}`}
                src={src}
                alt="Maximus Education & Migration"
                ratio="aspect-[4/3]"
                rounded="rounded-[12px]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </li>
          ))}
        </ul>
      </Section>

      {/* Mission, Vision, Goal */}
      <Section tone="mist">
        <Eyebrow>What drives us</Eyebrow>
        <H2>Mission, Vision and Goal</H2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              t: "Mission",
              src: img.mission,
              b: "Turn a student's plan to study abroad into a decision they can afford and a file that stands up, with the counseling, admission and visa work handled under one roof.",
            },
            {
              t: "Vision",
              src: img.vision,
              b: "A Bangladesh where no student loses an intake, or a deposit, because nobody told them the truth about their odds in the first session.",
            },
            {
              t: "Goal",
              src: img.goal,
              b: "Keep the visa success rate high across all thirteen destinations by saying no to the applications that will not succeed, and preparing the ones that will.",
            },
          ].map((x) => (
            <li key={x.t}>
              <article className="flex h-full flex-col overflow-hidden rounded-[12px] border border-line bg-white shadow-[var(--shadow-card)]">
                <Photo
                  seed={`about-${x.t}`}
                  src={x.src}
                  alt={x.t}
                  ratio="aspect-[16/10]"
                  rounded="rounded-t-[12px]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="p-6">
                  <H3>{x.t}</H3>
                  <p className="mt-2.5 text-[0.9rem] leading-6 text-ink-soft">{x.b}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      {/* Director's welcome */}
      <Section>
        <div className="grid gap-9 lg:grid-cols-[0.42fr_1fr] lg:items-start lg:gap-14">
          <Photo
            seed="director"
            src={img.director}
            alt="Sk Iqbal Bin Jahed, Director"
            ratio="aspect-[4/5]"
            rounded="rounded-[14px]"
            sizes="(max-width: 1024px) 100vw, 30vw"
          />
          <div>
            <Eyebrow>From the Director</Eyebrow>
            <H2>A Word of Welcome</H2>
            <div className="prose-mx mt-5 max-w-none text-[0.98rem]">
              <p>
                Replace this with the Director&apos;s own message from the current site. It is
                the most personal thing on the page, so it should stay in his words rather
                than ours.
              </p>
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-[1rem] font-semibold text-ink">Sk Iqbal Bin Jahed</p>
              <p className="mt-0.5 text-[0.86rem] text-ink-mute">
                Director, {brand.name}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <Eyebrow>People</Eyebrow>
        <H2>Meet the Team</H2>
        <Lede>
          Counselors are assigned by destination, so the person handling your file works on that
          country every day.
        </Lede>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((a) => (
            <li key={a.slug}>
              <Card className="h-full">
                <Avatar src={undefined} name={a.name} size={64} />
                <H3 className="mt-4">{a.name}</H3>
                <p className="mt-1 text-[0.84rem] font-medium text-sky">{a.role}</p>
                <p className="mt-1 text-[0.82rem] text-ink-mute">
                  {a.years} experience · {a.countries}
                </p>
                <p className="mt-3 text-[0.88rem] leading-6 text-ink-soft">{a.bio}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <Eyebrow>Credentials</Eyebrow>
        <H2>Our Accreditations</H2>
        <Lede>
          These are the bodies that hold us to a standard, and the ones you should check before
          trusting any consultancy in Bangladesh.
        </Lede>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {accreditations.map((a) => (
            <li key={a.short}>
              <Card className="h-full">
                <span className="inline-flex rounded-md border border-line px-3 py-1.5 text-[0.76rem] font-bold tracking-[0.07em] text-navy">
                  {a.short}
                </span>
                <p className="mt-3 text-[0.9rem] leading-6 text-ink-soft">{a.name}</p>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <AccreditationRow items={accreditations} />
        </div>
      </Section>

      {mediaItems.length ? (
        <Section>
          <Eyebrow>Press</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <H2>Maximus in Media &amp; Press</H2>
            <Button href="/media" variant="ghost">View All Media Coverage <ArrowRight /></Button>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mediaItems.slice(0, 3).map((m) => (
              <li key={m.slug}><MediaCard item={m} /></li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section tone="mist">
        <Eyebrow>Visit us</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2>Our Offices</H2>
          <Button href="/offices" variant="ghost">All offices <ArrowRight /></Button>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/offices/${o.slug}`}
                data-tap
                className="group block h-full rounded-[12px] border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-sky hover:shadow-[var(--shadow-card)]"
              >
                <H3>{o.area}</H3>
                <address className="mt-2 not-italic text-[0.86rem] leading-6 text-ink-soft">
                  {o.address}<br />{o.city} {o.postcode}
                </address>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-navy group-hover:text-sky">
                  Office details <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand source="about" />

    </>
  );
}
