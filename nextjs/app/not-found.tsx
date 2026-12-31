import { Container, Button, ArrowRight, H3 } from "@/components/ui";
import { destinationCards } from "@/lib/data/destinations";
import Link from "next/link";
import { Flag } from "@/components/Flag";

/** Custom 404 with links to destinations and Book Counseling (plan, p.15). */
export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28" width="narrow">
      <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-orange">404</p>
      <h1 className="mt-3 text-[1.9rem] font-semibold leading-tight tracking-[-0.03em] sm:text-[2.3rem]">
        We could not find that page
      </h1>
      <p className="mt-4 text-[1rem] leading-7 text-ink-soft">
        The page may have moved when we rebuilt the site. Try one of the destinations below, or
        search the Course Finder.
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button href="/book-counseling" size="lg">Book Counseling <ArrowRight /></Button>
        <Button href="/find-a-course" variant="ghost" size="lg">Open the Course Finder</Button>
      </div>

      <div className="mt-12">
        <H3>Study destinations</H3>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {destinationCards.map((d) => (
            <li key={d.href}>
              <Link
                href={d.href}
                data-tap
                className="flex items-center gap-2.5 rounded-[10px] border border-line bg-white px-4 py-3 text-[0.9rem] font-medium text-ink transition-colors hover:border-sky"
              >
                <Flag code={d.flag} className="h-[0.8rem]" />
                {d.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
