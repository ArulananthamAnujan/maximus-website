import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { offices } from "@/lib/data/offices";
import { contact } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Eyebrow, H2, H3, Button, ArrowRight, Photo } from "@/components/ui";
import { JsonLd, webPageSchema } from "@/components/Schema";
import { CtaBand } from "@/components/CtaBand";
import { YourOffice } from "@/components/YourOffice";

const TITLE = "Our Offices in Six Countries Worldwide";
const DESCRIPTION =
  "Visit a Maximus office in Melbourne, Dhaka, Colombo, Shenyang, Kuching or Chaiyaphum. Address, phone, email and directions for every one of them.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/offices" });

export default function OfficesPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/offices", title: TITLE, description: DESCRIPTION })} />
      <PageHero
        title="Our Offices"
        lede={`Four offices across three cities, open six days a week. ${contact.hours}`}
        crumbs={[{ name: "Our Offices", href: "/offices" }]}
        photo={photoFor("offices")}
      />

      <Section>
        <Eyebrow>Visit us</Eyebrow>
        <H2>Find Your Nearest Office</H2>
        <div className="mt-8">
          <YourOffice />
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {offices.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/offices/${o.slug}`}
                data-tap
                className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-line bg-white shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:border-sky hover:shadow-[var(--shadow-lift)]"
              >
                <Photo
                  seed={o.slug}
                  src={photoFor(o.slug)}
                  alt={`Maximus ${o.area} office`}
                  ratio="aspect-[16/9]"
                  rounded="rounded-t-[12px]"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="flex flex-1 flex-col p-6">
                  <H3>{o.area}</H3>
                  <address className="mt-2 not-italic text-[0.88rem] leading-6 text-ink-soft">
                    {o.address}, {o.city} {o.postcode}
                  </address>
                  <p className="mt-2 flex-1 text-[0.87rem] leading-6 text-ink-soft">{o.intro}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-navy group-hover:text-sky">
                    Office details <ArrowRight />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <Eyebrow>Prefer online?</Eyebrow>
        <H2>Book a virtual session instead</H2>
        <p className="mt-3 max-w-xl text-[0.98rem] leading-7 text-ink-soft">
          If none of our offices is near you, choose virtual counseling on the booking form and a
          counselor will call at the time you pick.
        </p>
        <div className="mt-7">
          <Button href="/book-counseling" size="lg">Book Counseling <ArrowRight /></Button>
        </div>
      </Section>
      <CtaBand source="offices" />

    </>
  );
}
