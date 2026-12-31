import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { brand, contact } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy and How We Use Your Data",
  description:
    "How Maximus Education & Migration collects, uses, shares and protects the personal information you give us through this website and our counseling.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        lede={`How we handle the information you give ${brand.name}.`}
        crumbs={[{ name: "Privacy Policy", href: "/privacy-policy" }]}
      />
      <Container className="py-10 sm:py-14" width="narrow">
        <div className="rounded-[12px] border-l-[3px] border-l-orange bg-orange-soft p-6">
          <p className="text-[0.9rem] leading-6 text-ink">
            <span className="font-semibold">Before launch:</span> have this policy reviewed by a
            lawyer against Bangladeshi law and, where applicable, the data protection rules of
            the countries you advertise in. Google Ads and Meta Ads both require a published
            privacy policy that accurately describes your tracking.
          </p>
        </div>

        <div className="prose-mx mt-9">
          <h2>What we collect</h2>
          <p>
            When you submit a form on this website we collect your name, phone number, email
            address and the study details you provide, such as your preferred country, study
            level, previous qualification and English test result. We collect nothing else from
            the form.
          </p>
          <p>
            We also collect standard analytics data about how pages on this site are used,
            through Google Analytics and the Meta Pixel. This includes your approximate location,
            the pages you visit, and the device and browser you use.
          </p>

          <h2>Why we collect it</h2>
          <ul>
            <li>To contact you about the counseling session or enquiry you submitted</li>
            <li>To prepare your university applications and visa file, if you proceed</li>
            <li>To tell you about intakes, scholarship deadlines and events relevant to you</li>
            <li>To understand which pages help students and which do not</li>
          </ul>

          <h2>Who we share it with</h2>
          <p>
            We share your details with the universities and institutions you ask us to apply to,
            and with the relevant immigration authority as part of your visa application. We do
            not sell your details, and we do not pass them to any other consultancy or
            advertiser.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiry details for as long as needed to serve you, and application and visa
            records for the period required by the institutions and authorities involved. You can
            ask us to delete your details at any time.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to correct or delete your information, or to stop contacting you, by
            emailing <a href={`mailto:${contact.email}`}>{contact.email}</a>. You can also block
            cookies in your browser; the site will still work, though analytics will not record
            your visit.
          </p>

          <h2>Contact</h2>
          <p>
            {brand.name}
            <br />
            Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            Phone: <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
          </p>
        </div>
      </Container>
    </>
  );
}
