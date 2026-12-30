import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { contact } from "@/lib/site";
import { Container, H3, Button, Card, ArrowRight } from "@/components/ui";

/**
 * Conversion goal page (plan, p.10). It is excluded from the sitemap and
 * disallowed in robots.txt, so it carries noindex here too.
 */
export const metadata: Metadata = buildMetadata({
  title: "Thank You: A Counselor Will Call You",
  description:
    "Your request has been received. A Maximus counselor who handles your destination will call you within one working day, and usually much sooner.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <Container className="py-20 sm:py-28" width="narrow">
      <div className="text-center">
        <span
          aria-hidden
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky-soft"
        >
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="#1C5A8C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 16.5 4.5 4.5L23 11" />
          </svg>
        </span>
        <h1 className="mt-7 text-[1.8rem] font-semibold leading-tight tracking-[-0.03em] sm:text-[2.2rem]">
          Thank you. A counselor will call you.
        </h1>
        <p className="mt-4 text-[1rem] leading-7 text-ink-soft">
          We have your request. A counselor who works on your destination will call within one
          working day, usually sooner. If you need us before then, call or message us directly.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={`tel:${contact.phoneHref}`} size="lg">Call {contact.phone}</Button>
          <Button href="/find-a-course" variant="ghost" size="lg">
            Browse courses meanwhile <ArrowRight />
          </Button>
        </div>
      </div>

      <Card className="mt-12 text-left">
        <H3>While you wait</H3>
        <ul className="mt-3 space-y-2.5 text-[0.92rem] leading-6 text-ink-soft">
          <li>
            Start gathering your academic transcripts and certificates. Attestation takes longer
            than students expect.
          </li>
          <li>
            If your funds are not yet in place, start building the bank statement now. For the UK
            it must sit untouched for 28 days.
          </li>
          <li>
            If you have not sat IELTS or PTE, book a date. Scores take about two weeks to arrive.
          </li>
        </ul>
      </Card>
    </Container>
  );
}
