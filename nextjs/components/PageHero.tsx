import Image from "next/image";
import { Container } from "./ui";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/**
 * Standard inner-page header: breadcrumb, H1, lede.
 *
 * Pass `photo` for the photographic treatment used on the home and country
 * pages. Without one it falls back to the light grey band.
 */
export function PageHero({
  title,
  lede,
  crumbs,
  tone = "mist",
  photo,
}: {
  title: string;
  lede?: string;
  crumbs: Crumb[];
  tone?: "mist" | "navy";
  photo?: string;
}) {
  if (photo) {
    return (
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-navy-ink via-navy-deep to-navy text-white">
        <Image src={photo} alt="" fill priority sizes="100vw" className="-z-10 object-cover object-center" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-ink/93 via-navy-ink/78 to-navy-ink/45"
        />
        <Container className="py-12 sm:py-16">
          <Breadcrumbs items={crumbs} light />
          <h1 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.5rem]">
            {title}
          </h1>
          {lede ? (
            <p className="mt-4 max-w-2xl text-[1.02rem] leading-7 text-white/85">{lede}</p>
          ) : null}
        </Container>
      </div>
    );
  }

  const dark = tone === "navy";
  return (
    <div className={dark ? "bg-navy-deep text-white" : "border-b border-line bg-mist"}>
      <Container className="py-10 sm:py-12">
        <Breadcrumbs items={crumbs} light={dark} />
        <h1 className="mt-5 max-w-3xl text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[2.3rem]">
          {title}
        </h1>
        {lede ? (
          <p className={`mt-3 max-w-2xl text-[1rem] leading-7 ${dark ? "text-white/75" : "text-ink-soft"}`}>
            {lede}
          </p>
        ) : null}
      </Container>
    </div>
  );
}
