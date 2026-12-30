import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { brand, contact } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use for the Maximus Website",
  description:
    "The terms that apply to using the Maximus Education & Migration website, including the accuracy of the fees, intakes and visa information on it.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms of Use"
        lede={`The terms that apply when you use the ${brand.domain} website.`}
        crumbs={[{ name: "Terms", href: "/terms" }]}
      />
      <Container className="py-10 sm:py-14" width="narrow">
        <div className="rounded-[12px] border-l-[3px] border-l-orange bg-orange-soft p-5">
          <p className="text-[0.9rem] leading-6 text-ink">
            <span className="font-semibold">Before launch:</span> have these terms reviewed by a
            lawyer. The clauses below are a starting point, not legal advice.
          </p>
        </div>

        <div className="prose-mx mt-9">
          <h2>Information on this site</h2>
          <p>
            Tuition fees, living costs, intake dates, visa requirements and processing times
            change, sometimes at short notice. Every figure on this site carries the year it
            refers to and the official body it came from. Always confirm a figure against that
            official source, or with your counselor, before you make a financial or travel
            decision based on it.
          </p>

          <h2>No guarantee of admission or visa</h2>
          <p>
            Admission decisions are made by institutions and visa decisions by immigration
            authorities. {brand.name} prepares and submits applications and advises on the
            process; we cannot and do not guarantee an offer, a scholarship or a visa.
          </p>

          <h2>Fees</h2>
          <p>
            Counseling, course selection, admission support and visa guidance are provided free of
            charge. Tuition deposits, application fees, visa fees, medical fees and English test
            fees are paid by you directly to the institution or authority concerned.
          </p>

          <h2>Third-party links</h2>
          <p>
            This site links to government, university and news websites. We do not control those
            sites and are not responsible for their content.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
      </Container>
    </>
  );
}
