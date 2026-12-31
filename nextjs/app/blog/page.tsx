import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { postsByDate } from "@/lib/data/posts";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Eyebrow, H2, Lede } from "@/components/ui";
import { PostCard } from "@/components/cards";
import { JsonLd, webPageSchema } from "@/components/Schema";
import { CtaBand } from "@/components/CtaBand";

const TITLE = "Study Abroad Blog, Guides & News 2027";
const DESCRIPTION =
  "Guides and news for Bangladeshi students: visa funds, bank statements, intake deadlines and scholarships, written and reviewed by Maximus counselors.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/blog" });

export default function BlogPage() {
  const guides = postsByDate.filter((p) => p.kind === "guide");
  const news = postsByDate.filter((p) => p.kind === "news");

  return (
    <>
      <JsonLd data={webPageSchema({ path: "/blog", title: TITLE, description: DESCRIPTION })} />
      <PageHero
        title="Blog and News"
        lede="Every guide is written or reviewed by the counselor who handles that destination, and every figure carries the official source it came from."
        crumbs={[{ name: "Blog", href: "/blog" }]}
        photo={photoFor("blog")}
      />

      <Section>
        <Eyebrow>Guides</Eyebrow>
        <H2>Study Abroad Guides</H2>
        <Lede>Longer pieces on the parts of the process that cause the most refusals.</Lede>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((p) => (
            <li key={p.slug}><PostCard post={p} /></li>
          ))}
        </ul>
      </Section>

      {news.length ? (
        <Section tone="mist">
          <Eyebrow>News</Eyebrow>
          <H2>News and Updates</H2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((p) => (
              <li key={p.slug}><PostCard post={p} /></li>
            ))}
          </ul>
        </Section>
      ) : null}
      <CtaBand source="blog" />

    </>
  );
}
