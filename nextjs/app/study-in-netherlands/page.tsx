import type { Metadata } from "next";
import { CountryPage, derivedFaqs } from "@/components/CountryPage";
import { getCountry } from "@/lib/data/countries";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, webPageSchema, faqSchema } from "@/components/Schema";

const SLUG = "study-in-netherlands";
const TITLE = "Study in Netherlands 2027: Fees & Visa";
const DESCRIPTION =
  "Study in the Netherlands from Bangladesh: fees, living costs, intakes, visa steps, scholarships and jobs. Free counseling from Maximus, since 2014.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: `/${SLUG}`,
});

export default function Page() {
  const country = getCountry(SLUG);
  if (!country) throw new Error(`Missing country data for ${SLUG}`);
  const faqs = [...country.faqs, ...derivedFaqs(country)];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: `/${SLUG}`, title: TITLE, description: DESCRIPTION }),
          faqSchema(faqs),
        ]}
      />
      <CountryPage country={country} />
    </>
  );
}
