import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { courses, getCourse, formatTuition } from "@/lib/data/courses";
import { getCountry, inSentence } from "@/lib/data/countries";
import {
  Section, Container, Eyebrow, H2, H3, Button, Card, ArrowRight, Badge, SourceNote,
} from "@/components/ui";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LeadForm } from "@/components/LeadForm";
import { CourseCard } from "@/components/cards";
import { JsonLd, courseSchema, webPageSchema } from "@/components/Schema";
import { Flag } from "@/components/Flag";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return buildMetadata({ title: "Course not found", description: "This course is no longer listed.", path: `/find-a-course/${slug}`, noIndex: true });

  const country = getCountry(course.countrySlug);
  return buildMetadata({
    /* Course name plus destination: it reads the way the search does
       ("master of data science in canada") and lands inside the plan's
       50–60 character window once the brand suffix is added. */
    title: `${course.name} in ${getCountry(course.countrySlug)?.name ?? "Abroad"}`,
    description:
      `${course.name} at ${course.university}, ${course.city}. Entry requirements, intakes, tuition fees and scholarships for Bangladeshi students in ${country?.name ?? ""}.`.slice(0, 155),
    path: `/find-a-course/${course.slug}`,
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const country = getCountry(course.countrySlug);
  const related = courses
    .filter((c) => c.slug !== course.slug && (c.countrySlug === course.countrySlug || c.subject === course.subject))
    .slice(0, 3);

  const years = course.durationMonths / 12;
  const duration =
    course.durationMonths < 12
      ? `${course.durationMonths} months`
      : `${Math.round(years * 10) / 10} ${years === 1 ? "year" : "years"}`;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: `/find-a-course/${course.slug}`,
            title: course.name,
            description: course.overview,
          }),
          courseSchema(course, country?.name ?? ""),
        ]}
      />

      <div className="border-b border-line bg-mist">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs
            items={[
              { name: "Course Finder", href: "/find-a-course" },
              { name: course.name, href: `/find-a-course/${course.slug}` },
            ]}
          />
          <p className="mt-5 text-[0.88rem] font-medium text-ink-mute">{course.university}</p>
          <h1 className="mt-1.5 max-w-3xl text-[1.7rem] font-semibold leading-[1.18] tracking-[-0.03em] sm:text-[2.15rem]">
            {course.name}
          </h1>
          <ul className="mt-4 flex flex-wrap gap-2">
            <li><Badge>{course.level}</Badge></li>
            <li>
              <Badge tone="line">
                {country ? <Flag code={country.flag} className="mr-1 h-[0.72rem]" /> : null}
                {course.city}, {country?.name}
              </Badge>
            </li>
            <li><Badge tone="line">{duration}</Badge></li>
            {course.scholarshipAvailable ? <li><Badge tone="orange">Scholarship available</Badge></li> : null}
          </ul>
        </Container>
      </div>

      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-9 lg:grid-cols-[1fr_22rem] lg:gap-12">
          <div>
            <h2 className="text-[1.4rem] font-semibold tracking-[-0.02em]">Course overview</h2>
            <p className="mt-3 text-[0.98rem] leading-7 text-ink-soft">{course.overview}</p>

            <h2 className="mt-9 text-[1.4rem] font-semibold tracking-[-0.02em]">Key details</h2>
            <dl className="mt-4 overflow-hidden rounded-[12px] border border-line">
              {[
                { k: "Study level", v: course.level },
                { k: "Subject area", v: course.subject },
                { k: "Duration", v: duration },
                { k: "Intakes", v: course.intakeMonths.join(", ") },
                { k: "Entry requirement", v: course.entryRequirement },
                { k: "English requirement", v: course.englishTest.length ? course.englishTest.join(" or ") : "No English test required for this program" },
                { k: `Tuition fee (${course.tuitionYear})`, v: formatTuition(course) },
              ].map((row) => (
                <div key={row.k} className="grid gap-1 border-b border-line bg-white px-5 py-4 last:border-0 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="text-[0.84rem] font-semibold text-ink-mute">{row.k}</dt>
                  <dd className="text-[0.93rem] leading-6 text-ink">{row.v}</dd>
                </div>
              ))}
            </dl>
            <SourceNote year={course.tuitionYear} source={`${course.university} published fees`} />

            {course.scholarshipAvailable ? (
              <Card className="mt-6 bg-orange-soft">
                <H3>Scholarship information</H3>
                <p className="mt-2 text-[0.92rem] leading-7 text-ink-soft">
                  This program has had scholarship funding available in recent intakes. Amounts,
                  eligibility and deadlines change every year, so ask your counselor what is open
                  for your intake before you apply.
                </p>
                <div className="mt-4">
                  <Button href="/scholarships" variant="ghost">
                    All scholarships <ArrowRight />
                  </Button>
                </div>
              </Card>
            ) : null}

            {country ? (
              <Card className="mt-6">
                <H3>Visa and work rights in {inSentence(country)}</H3>
                <p className="mt-2 text-[0.92rem] leading-7 text-ink-soft">
                  {country.partTimeWork.value}. After graduating: {country.postStudyWork.value.toLowerCase()}.
                </p>
                <div className="mt-4">
                  <Button href={`/${country.slug}`} variant="ghost">
                    Full {country.name} guide <ArrowRight />
                  </Button>
                </div>
              </Card>
            ) : null}
          </div>

          {/* Enquiry form, pre-filled with the course name (plan, p.10) */}
          <aside id="enquire" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[14px] border border-line bg-white p-6 shadow-[var(--shadow-card)]">
              <p className="rule-eyebrow text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy">
                Enquire now
              </p>
              <p className="mt-4 text-[0.95rem] leading-6 text-ink-soft">
                Your enquiry goes to the counselor who handles {country?.name ?? "this destination"},
                with this course attached.
              </p>
              <div className="mt-5">
                <LeadForm
                  fields={["name", "phone", "email", "intake"]}
                  cta="Enquire Now"
                  source={`course-${course.slug}`}
                  course={course.name}
                  defaultCountry={course.countrySlug}
                  columns={1}
                />
              </div>
              <div className="mt-5 border-t border-line pt-5">
                <Button href="/book-counseling" variant="ghost" className="w-full">
                  Free Counseling <ArrowRight />
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </Container>

      {related.length ? (
        <Section tone="mist">
          <Eyebrow>Similar</Eyebrow>
          <H2>Related Courses</H2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <li key={c.slug}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Button href="/find-a-course" variant="ghost">
              Back to Course Finder <ArrowRight />
            </Button>
          </div>
        </Section>
      ) : null}
    </>
  );
}
