import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Container, Eyebrow, H2, Lede } from "@/components/ui";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CourseFinder } from "@/components/CourseFinder";
import { JsonLd, webPageSchema } from "@/components/Schema";
import { courses } from "@/lib/data/courses";

const TITLE = "Find a Course Abroad: Search by Intake";
const DESCRIPTION =
  "Search courses abroad by destination, study level, subject, intake and tuition fee. Compare entry requirements and apply with free Maximus support.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/find-a-course",
});

export default function FindACoursePage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/find-a-course", title: TITLE, description: DESCRIPTION })} />

      <div className="border-b border-line bg-mist">
        <Container className="py-10 sm:py-12">
          <Breadcrumbs items={[{ name: "Course Finder", href: "/find-a-course" }]} />
          <h1 className="mt-5 text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[2.3rem]">
            Find Your Course Abroad
          </h1>
          <p className="mt-3 max-w-2xl text-[1rem] leading-7 text-ink-soft">
            {courses.length} programs across our thirteen destinations, with the entry requirement,
            next intake and tuition fee on every card. Our counselors work with more than this
            list holds, so ask if you cannot find what you want.
          </p>
        </Container>
      </div>

      <Container className="py-10 sm:py-12 lg:py-14" width="wide">
        <Suspense
          fallback={
            <p className="py-20 text-center text-[0.92rem] text-ink-mute">Loading courses…</p>
          }
        >
          <CourseFinder />
        </Suspense>
      </Container>
    </>
  );
}
