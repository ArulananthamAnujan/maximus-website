import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { contact } from "@/lib/site";
import { offices } from "@/lib/data/offices";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Container, Eyebrow, H2, H3, Card, Button, ArrowRight } from "@/components/ui";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd, webPageSchema } from "@/components/Schema";
import { YourOffice } from "@/components/YourOffice";

const TITLE = "Contact Maximus Education & Migration";
const DESCRIPTION =
  "Call, WhatsApp or email Maximus Education & Migration, or visit an office: Melbourne, Dhaka, Colombo, Shenyang, Kuching or Chaiyaphum. Six countries.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/contact", title: TITLE, description: DESCRIPTION })} />
      <PageHero
        title="Contact Maximus Education & Migration"
        lede="Call us, message us on WhatsApp, or walk into any office during opening hours. For a counseling session, use the booking page so we can hold a slot for you."
        crumbs={[{ name: "Contact Us", href: "/contact" }]}
        photo={photoFor("contact")}
      />

      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-9 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <div>
            <h2 className="text-[1.4rem] font-semibold tracking-[-0.02em]">Reach us directly</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Card>
                <H3>Phone</H3>
                <a href={`tel:${contact.phoneHref}`} className="mt-2 block text-[1.02rem] font-semibold text-navy hover:underline">
                  {contact.phone}
                </a>
                <p className="mt-2 text-[0.85rem] text-ink-mute">{contact.hours}</p>
              </Card>
              <Card>
                <H3>WhatsApp</H3>
                <a
                  href={`https://wa.me/${contact.whatsappHref}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-[1.02rem] font-semibold text-navy hover:underline"
                >
                  {contact.whatsapp}
                </a>
                <p className="mt-2 text-[0.85rem] text-ink-mute">Send documents and questions any time.</p>
              </Card>
              <Card>
                <H3>Email</H3>
                <a href={`mailto:${contact.email}`} className="mt-2 block text-[0.98rem] font-semibold text-navy hover:underline">
                  {contact.email}
                </a>
                <p className="mt-2 text-[0.85rem] text-ink-mute">We reply within one working day.</p>
              </Card>
              <Card>
                <H3>Press</H3>
                <a href={`mailto:${contact.pressEmail}`} className="mt-2 block text-[0.98rem] font-semibold text-navy hover:underline">
                  {contact.pressEmail}
                </a>
                <p className="mt-2 text-[0.85rem] text-ink-mute">
                  Media enquiries only. <Link href="/media" className="text-navy underline underline-offset-4">Press page</Link>
                </p>
              </Card>
            </div>

            <h2 className="mt-10 text-[1.4rem] font-semibold tracking-[-0.02em]">Our offices</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {offices.map((o) => (
                <li key={o.slug}>
                  <Card className="h-full">
                    <H3>{o.area}</H3>
                    <address className="mt-2 not-italic text-[0.89rem] leading-6 text-ink-soft">
                      {o.address}
                      <br />
                      {o.city} {o.postcode}
                      <br />
                      <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="text-navy hover:underline">{o.phone}</a>
                      <br />
                      <a href={`mailto:${o.email}`} className="text-navy hover:underline">{o.email}</a>
                    </address>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-tap
                        className="inline-flex items-center gap-1.5 rounded-[9px] border border-line px-3.5 py-2 text-[0.83rem] font-semibold text-navy hover:border-sky"
                      >
                        Open in Maps
                      </a>
                      <Link
                        href={`/offices/${o.slug}`}
                        data-tap
                        className="inline-flex items-center gap-1.5 rounded-[9px] border border-line px-3.5 py-2 text-[0.83rem] font-semibold text-navy hover:border-sky"
                      >
                        Office page <ArrowRight />
                      </Link>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[14px] border border-line bg-white p-6 shadow-[var(--shadow-card)]">
              <H3>General enquiry</H3>
              <p className="mt-2 text-[0.87rem] leading-6 text-ink-soft">
                For anything that is not a counseling booking.
              </p>
              <div className="mt-5">
                <LeadForm fields={["name", "phone", "email", "message"]} cta="Send Message" source="contact-page" columns={1} />
              </div>
            </div>
          </aside>
        </div>
      </Container>

      <Section>
        <YourOffice />
      </Section>

      <Section tone="mist">
        <Eyebrow>Counseling</Eyebrow>
        <H2>Want a full session instead?</H2>
        <div className="mt-6">
          <Button href="/book-counseling" size="lg">Book Counseling <ArrowRight /></Button>
        </div>
      </Section>
    </>
  );
}
