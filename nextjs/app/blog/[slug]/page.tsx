import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { posts, getPost } from "@/lib/data/posts";
import { getAuthor } from "@/lib/data/content";
import { getCountry } from "@/lib/data/countries";
import { Section, Container, Eyebrow, H2, H3, Button, Card, ArrowRight, Avatar } from "@/components/ui";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Accordion } from "@/components/Accordion";
import { PostCard } from "@/components/cards";
import { JsonLd, articleSchema, faqSchema } from "@/components/Schema";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return buildMetadata({ title: "Article not found", description: "This article is no longer published.", path: `/blog/${slug}`, noIndex: true });

  return buildMetadata({
    title: post.title.slice(0, 60),
    description: post.excerpt.slice(0, 155),
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
  });
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = getAuthor(post.authorSlug);
  const reviewer = getAuthor(post.reviewerSlug);
  const country = post.countrySlug ? getCountry(post.countrySlug) : undefined;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const longEnough = post.sections.length >= 3;

  return (
    <>
      <JsonLd
        data={[
          articleSchema(post, author?.name ?? "Maximus counselor", reviewer?.name ?? "Maximus counselor"),
          faqSchema(post.faqs),
        ]}
      />

      <div className="border-b border-line bg-mist">
        <Container className="py-10 sm:py-12" width="narrow">
          <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]} />
          <h1 className="mt-5 text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.03em] sm:text-[2.2rem]">
            {post.title}
          </h1>

          {/* Author + reviewer + dates (E-E-A-T, plan p.16) */}
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.85rem] text-ink-mute">
            <span>
              By <span className="font-semibold text-ink">{author?.name}</span>
              {author ? `, ${author.role}` : null}
            </span>
            <span aria-hidden className="opacity-40">·</span>
            <span>Reviewed by <span className="font-semibold text-ink">{reviewer?.name}</span></span>
            <span aria-hidden className="opacity-40">·</span>
            <span>Published {fmt(post.published)}</span>
            {post.updated !== post.published ? (
              <>
                <span aria-hidden className="opacity-40">·</span>
                <span>Last updated {fmt(post.updated)}</span>
              </>
            ) : null}
          </div>
        </Container>
      </div>

      <Container className="py-10 sm:py-12" width="narrow">
        {/* Quick answer box for AEO */}
        <div className="rounded-[12px] border-l-[3px] border-l-sky bg-sky-soft p-6">
          <p className="text-[0.76rem] font-semibold uppercase tracking-[0.13em] text-navy">Quick answer</p>
          <p className="mt-2 text-[0.97rem] leading-7 text-ink">{post.quickAnswer}</p>
        </div>

        {longEnough ? (
          <nav aria-label="Table of contents" className="mt-8 rounded-[12px] border border-line p-6">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.13em] text-ink-mute">On this page</p>
            <ol className="mt-3 space-y-2">
              {post.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#s${i}`} className="text-[0.89rem] text-ink-soft hover:text-navy hover:underline">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <article className="prose-mx mt-9">
          {post.sections.map((s, i) => (
            <section key={s.heading} id={`s${i}`} className="scroll-mt-28">
              <h2>{s.heading}</h2>
              {s.body.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </section>
          ))}
        </article>

        {post.tip ? (
          <div className="mt-9 rounded-[12px] border-l-[3px] border-l-orange bg-orange-soft p-6">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.13em] text-orange-deep">
              Maximus tip
            </p>
            <p className="mt-2 text-[0.96rem] leading-7 text-ink">{post.tip}</p>
          </div>
        ) : null}

        {post.faqs.length ? (
          <section className="mt-10">
            <h2 className="text-[1.4rem] font-semibold tracking-[-0.02em]">Frequently asked questions</h2>
            <div className="mt-5">
              <Accordion items={post.faqs} defaultOpen={-1} />
            </div>
          </section>
        ) : null}

        {/* CTA */}
        <div className="mt-10 rounded-[14px] bg-navy-deep p-6 text-white sm:p-8">
          <h2 className="text-[1.3rem] font-semibold tracking-[-0.02em]">
            Want this checked against your own documents?
          </h2>
          <p className="mt-3 text-[0.95rem] leading-7 text-white/75">
            A counselor will go through your results, your funds and your timeline in a free
            session, and tell you what to fix before you apply.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/book-counseling" size="lg">Book Counseling <ArrowRight /></Button>
            {country ? (
              <Button href={`/${country.slug}`} variant="white" size="lg">
                Study in {country.theName ?? country.name}
              </Button>
            ) : null}
          </div>
        </div>

        {/* Sources */}
        {post.sources.length ? (
          <section className="mt-10 border-t border-line pt-7">
            <h2 className="text-[1.1rem] font-semibold tracking-[-0.015em]">Sources</h2>
            <ul className="mt-3 space-y-2">
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.89rem] text-navy underline underline-offset-4"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Author bio */}
        {author ? (
          <Card className="mt-8 flex gap-5">
            <Avatar name={author.name} size={64} />
            <div>
              <H3>{author.name}</H3>
              <p className="mt-1 text-[0.84rem] font-medium text-sky">{author.role}</p>
              <p className="mt-1 text-[0.83rem] text-ink-mute">
                {author.years} experience · {author.countries}
              </p>
              <p className="mt-2.5 text-[0.89rem] leading-6 text-ink-soft">{author.bio}</p>
            </div>
          </Card>
        ) : null}
      </Container>

      {related.length ? (
        <Section tone="mist">
          <Eyebrow>Keep reading</Eyebrow>
          <H2>Related Articles</H2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}><PostCard post={p} /></li>
            ))}
          </ul>
          <div className="mt-7">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-navy hover:text-sky">
              All articles <ArrowRight />
            </Link>
          </div>
        </Section>
      ) : null}
    </>
  );
}
