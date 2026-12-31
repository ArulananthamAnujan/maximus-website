import Link from "next/link";
import type { Country, Course, MxEvent, Post, SuccessStory, MediaItem } from "@/lib/data/types";
import { getCountry } from "@/lib/data/countries";
import { formatTuition } from "@/lib/data/courses";
import { ArrowRight, Avatar, Badge, LinkCard, Photo } from "./ui";
import { CountryEmblem } from "./Photo";
import { countryPhoto, countryGraphic, photoFor } from "@/lib/data/images";
import { Flag } from "@/components/Flag";

/* ---------------- Country ---------------- */

export function CountryCard({ country }: { country: Country }) {
  return (
    <LinkCard href={`/${country.slug}`} className="flex h-full flex-col p-0">
      <div className="relative">
        <Photo
          seed={country.slug}
          src={countryPhoto(country.slug)}
          alt={`Studying in ${country.theName ?? country.name}`}
          ratio="aspect-[16/10]"
          rounded="rounded-t-[12px]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <CountryEmblem country={country} graphic={countryGraphic(country.slug)} />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-7">
        <p className="text-[1.05rem] font-semibold text-ink">{country.name}</p>
        <p className="mt-2 flex-1 text-[0.87rem] leading-6 text-ink-soft">{country.blurb}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-navy group-hover:text-sky">
          Explore <ArrowRight />
        </span>
      </div>
    </LinkCard>
  );
}

export { CountryEmblem } from "./Photo";

/* ---------------- Course ---------------- */

export function CourseCard({ course }: { course: Course }) {
  const country = getCountry(course.countrySlug);
  /* The plan asks the result card itself to carry Enquire Now and Free
     Counseling (p.10), so the card cannot be one big link — a link inside a
     link is invalid. The course name is the link instead. */
  return (
    <article className="group flex h-full flex-col rounded-[12px] border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[9px] bg-navy text-[0.8rem] font-bold text-white"
          title={course.university}
        >
          {initials(course.university)}
        </span>
        <div className="min-w-0">
          <p className="line-clamp-2 text-[0.78rem] leading-4 text-ink-mute">{course.university}</p>
          <h3 className="mt-0.5 text-[0.98rem] font-semibold leading-6 text-ink">
            <Link
              href={`/find-a-course/${course.slug}`}
              className="transition-colors hover:text-navy focus-visible:text-navy"
            >
              {course.name}
            </Link>
          </h3>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <Badge>{course.level}</Badge>
        {course.scholarshipAvailable ? <Badge tone="orange">Scholarship</Badge> : null}
      </div>

      <dl className="mt-5 flex-1 space-y-3 border-t border-line pt-4 text-[0.86rem]">
        <div>
          <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-mute">
            Where
          </dt>
          <dd className="mt-0.5 flex items-center gap-1.5 leading-5 text-ink-soft">
            {country ? <Flag code={country.flag} className="h-[0.7rem]" /> : null}
            {course.city}, {country?.name}
          </dd>
        </div>
        <Row label="Next intake" value={course.intakeMonths.join(", ")} />
        <Row label="Entry" value={course.entryRequirement} />
        <Row
          label="English"
          value={course.englishTest.length ? course.englishTest.join(" / ") : "Not required"}
        />
        <Row label={`Tuition (${course.tuitionYear})`} value={formatTuition(course)} strong />
      </dl>

      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-line pt-4">
        <Link
          href={`/find-a-course/${course.slug}#enquire`}
          className="inline-flex items-center justify-center rounded-[9px] bg-orange px-2 py-2.5 text-center text-[0.78rem] font-semibold whitespace-nowrap text-white transition-colors hover:bg-orange-deep"
        >
          Enquire Now
        </Link>
        <Link
          href="/book-counseling"
          className="inline-flex items-center justify-center rounded-[9px] border border-line px-2 py-2.5 text-center text-[0.78rem] font-semibold whitespace-nowrap text-navy transition-colors hover:border-sky"
        >
          Free Counseling
        </Link>
      </div>
    </article>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div>
      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-mute">
        {label}
      </dt>
      <dd className={`mt-0.5 leading-5 ${strong ? "font-semibold text-navy" : "text-ink-soft"}`}>
        {value}
      </dd>
    </div>
  );
}

function initials(name: string) {
  return name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

/* ---------------- Event ---------------- */

export function EventCard({ event }: { event: MxEvent }) {
  const d = new Date(event.date);
  return (
    <article
      id={event.slug}
      className="flex h-full flex-col rounded-[12px] border border-line bg-white p-6 shadow-[var(--shadow-card)]"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[10px] bg-navy text-white">
          <span className="text-[1.15rem] font-semibold leading-none">{d.getUTCDate()}</span>
          <span className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-wider text-white/75">
            {d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" })}
          </span>
        </div>
        <div>
          <Badge tone={event.past ? "line" : "orange"}>{event.type}</Badge>
          <h3 className="mt-2 text-[1rem] font-semibold leading-6 text-ink">{event.title}</h3>
        </div>
      </div>

      <p className="mt-3 flex-1 text-[0.87rem] leading-6 text-ink-soft">{event.summary}</p>

      <p className="mt-3 text-[0.82rem] text-ink-mute">
        {event.venue} · {event.city}
      </p>

      {!event.past ? (
        <Link
          href={`/book-counseling?event=${event.slug}`}
          data-tap
          className="mt-4 inline-flex items-center justify-center rounded-[10px] bg-orange px-4 py-2.5 text-[0.87rem] font-semibold text-white transition-colors hover:bg-orange-deep"
        >
          Register
        </Link>
      ) : null}
    </article>
  );
}

/* ---------------- Success story ---------------- */

export function StoryCard({ story }: { story: SuccessStory }) {
  const country = getCountry(story.countrySlug);
  return (
    <article className="mx-tcard h-full">
      <div className="flex items-center gap-3.5">
        <Avatar src={story.avatar} name={story.student} size={52} />
        <div className="min-w-0">
          <p className="truncate text-[0.95rem] font-semibold text-ink">{story.student}</p>
          <p className="mt-0.5 truncate text-[0.8rem] text-ink-mute">{story.university}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-1" aria-label={`${story.rating ?? 5} out of 5`}>
        {Array.from({ length: story.rating ?? 5 }).map((_, i) => (
          <svg key={i} width="13" height="13" viewBox="0 0 16 16" fill="#E68A24" aria-hidden>
            <path d="m8 1.6 1.9 4 4.3.6-3.1 3 .7 4.3L8 11.5l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.6Z" />
          </svg>
        ))}
      </div>

      {story.paraphrase ? (
        <p className="mt-3 flex-1 text-[0.91rem] leading-6 text-ink-soft">{story.quote}</p>
      ) : (
        <blockquote className="mt-3 flex-1 text-[0.91rem] leading-6 text-ink-soft">
          &ldquo;{story.quote}&rdquo;
        </blockquote>
      )}

      <footer className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3.5">
        {country ? (
          <Badge tone="line">
            <Flag code={country.flag} className="mr-1 h-[0.72rem]" />
            {country.name}
          </Badge>
        ) : null}
        <Badge tone="sky">{story.course}</Badge>
      </footer>
    </article>
  );
}

/* ---------------- Media ---------------- */

export function MediaCard({ item }: { item: MediaItem }) {
  const body = (
    <>
      <Photo seed={item.slug} src={photoFor(item.slug)} alt={item.headline} ratio="aspect-[16/9]" rounded="rounded-t-[12px]" />
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Badge tone="line">{item.type}</Badge>
          <span className="text-[0.78rem] text-ink-mute">
            {new Date(item.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
          </span>
        </div>
        <p className="mt-2 text-[0.8rem] font-semibold uppercase tracking-wider text-navy">{item.outlet}</p>
        <h3 className="mt-1 text-[0.98rem] font-semibold leading-6 text-ink">{item.headline}</h3>
        <p className="mt-2 text-[0.86rem] leading-6 text-ink-soft">{item.summary}</p>
      </div>
    </>
  );

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-[12px] border border-line bg-white shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
      >
        {body}
      </a>
    );
  }
  return (
    <article className="overflow-hidden rounded-[12px] border border-line bg-white shadow-[var(--shadow-card)]">
      {body}
    </article>
  );
}

/* ---------------- Blog post ---------------- */

export function PostCard({ post }: { post: Post }) {
  return (
    <LinkCard href={`/blog/${post.slug}`} className="flex h-full flex-col p-0">
      <Photo seed={post.slug} src={photoFor(post.slug)} alt={post.title} ratio="aspect-[16/9]" rounded="rounded-t-[12px]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <Badge tone={post.kind === "news" ? "orange" : "sky"}>
            {post.kind === "news" ? "News" : "Guide"}
          </Badge>
          <span className="text-[0.78rem] text-ink-mute">
            {new Date(post.updated).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
          </span>
        </div>
        <h3 className="mt-2.5 text-[1rem] font-semibold leading-6 text-ink">{post.title}</h3>
        <p className="mt-2 flex-1 text-[0.87rem] leading-6 text-ink-soft">{post.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-navy group-hover:text-sky">
          Read <ArrowRight />
        </span>
      </div>
    </LinkCard>
  );
}
