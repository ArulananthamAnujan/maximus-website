import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteFaqs } from "@/lib/data/content";
import { PageHero } from "@/components/PageHero";
import { photoFor } from "@/lib/data/images";
import { Section, Eyebrow, H2, Button, ArrowRight } from "@/components/ui";
import { Accordion } from "@/components/Accordion";
import { JsonLd, webPageSchema, faqSchema } from "@/components/Schema";
import { CtaBand } from "@/components/CtaBand";

const TITLE = "Study Abroad FAQs: Costs, Visas, IELTS";
const DESCRIPTION =
  "Answers on costs, bank statements, sponsors, IELTS, visa refusals and dependants for Bangladeshi students planning to study abroad. Free counseling.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/faq" });

export default function FaqPage() {
  const all = siteFaqs.flatMap((g) => g.items);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/faq", title: TITLE, description: DESCRIPTION }),
          faqSchema(all),
        ]}
      />
      <PageHero
        title="Frequently Asked Questions"
        lede="The questions students and parents ask us most often, answered plainly. Country-specific questions sit at the bottom of each country page."
        crumbs={[{ name: "FAQ", href: "/faq" }]}
        photo={photoFor("faq")}
      />

      {siteFaqs.map((group, i) => (
        <Section key={group.group} tone={i % 2 === 1 ? "mist" : "white"}>
          <Eyebrow>{group.group}</Eyebrow>
          <H2>{group.group}</H2>
          <div className="mt-7 max-w-4xl">
            <Accordion items={group.items} defaultOpen={-1} />
          </div>
        </Section>
      ))}

      <Section tone="navy">
        <Eyebrow light>Still unsure?</Eyebrow>
        <H2 className="text-white">Ask a Counselor Directly</H2>
        <p className="mt-3 max-w-xl text-[1rem] leading-7 text-white/70">
          A 45-minute session answers more than any FAQ page can, because the answer depends on
          your results and your budget.
        </p>
        <div className="mt-7">
          <Button href="/book-counseling" size="lg">Book Counseling <ArrowRight /></Button>
        </div>
      </Section>
      <CtaBand source="faq" />

    </>
  );
}
