import Link from "next/link";
import { Logo } from "./Logo";
import { footerNav, contact, accreditations, brand } from "@/lib/site";
import { offices } from "@/lib/data/offices";
import { YourOffice } from "@/components/YourOffice";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-7 lg:px-[22px] lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_repeat(4,1fr)]">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-[0.88rem] leading-6 text-white/65">
              Serving students since {brand.since}. {brand.visaSuccessLabel} across{" "}
              {brand.destinationsCount} destinations.
            </p>
            <div className="mt-5 flex gap-2.5">
              <Social href={contact.social.facebook} label="Facebook">
                <path d="M12.5 7H11a1 1 0 0 0-1 1v1.5h2.4l-.35 2.4H10V17H7.6v-5.1H6V9.5h1.6V8a3 3 0 0 1 3-3h1.9V7Z" />
              </Social>
              <Social href={contact.social.youtube} label="YouTube">
                <path d="M18 7.6a2 2 0 0 0-1.4-1.4C15.3 5.9 10 5.9 10 5.9s-5.3 0-6.6.3A2 2 0 0 0 2 7.6 21 21 0 0 0 1.7 11 21 21 0 0 0 2 14.4a2 2 0 0 0 1.4 1.4c1.3.3 6.6.3 6.6.3s5.3 0 6.6-.3a2 2 0 0 0 1.4-1.4 21 21 0 0 0 .3-3.4 21 21 0 0 0-.3-3.4ZM8.4 13.1V8.9l3.5 2.1-3.5 2.1Z" />
              </Social>
              <Social href={contact.social.linkedin} label="LinkedIn">
                <path d="M6.2 8.2v8H3.7v-8h2.5Zm.2-2.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0Zm9.9 5.6v4.8h-2.5v-4.4c0-1.1-.4-1.8-1.4-1.8-.8 0-1.2.5-1.4 1a1.7 1.7 0 0 0-.1.7v4.5H8.4s0-7.3 0-8h2.5v1.1c.3-.5 1-1.3 2.4-1.3 1.8 0 3 1.1 3 3.4Z" />
              </Social>
              <Social href={contact.social.instagram} label="Instagram">
                <path d="M10 6.9a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm0 5.1a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm4-5.3a.72.72 0 1 1-1.44 0 .72.72 0 0 1 1.44 0ZM13.3 3.5H6.7A3.2 3.2 0 0 0 3.5 6.7v6.6a3.2 3.2 0 0 0 3.2 3.2h6.6a3.2 3.2 0 0 0 3.2-3.2V6.7a3.2 3.2 0 0 0-3.2-3.2Zm2.1 9.8a2.1 2.1 0 0 1-2.1 2.1H6.7a2.1 2.1 0 0 1-2.1-2.1V6.7a2.1 2.1 0 0 1 2.1-2.1h6.6a2.1 2.1 0 0 1 2.1 2.1v6.6Z" />
              </Social>
            </div>
          </div>

          {footerNav.map((col) => (
            <div key={col.heading}>
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.13em] text-sky">
                {col.heading}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      data-tap
                      className="text-[0.88rem] text-white/70 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/12 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((o) => (
            <div key={o.slug}>
              <p className="text-[0.86rem] font-semibold text-white">{o.area}</p>
              <address className="mt-1.5 not-italic text-[0.82rem] leading-6 text-white/65">
                {o.address}
                <br />
                {o.city} {o.postcode}
                <br />
                <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {o.phone}
                </a>
              </address>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/12 pt-6 text-[0.82rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <a href={`mailto:${contact.email}`} className="hover:text-white">
              {contact.email}
            </a>
            <span className="mx-2 text-white/25">·</span>
            {contact.hours}
          </p>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-6 sm:px-7 lg:flex-row lg:items-center lg:justify-between lg:px-[22px]">
          <ul className="flex flex-wrap items-center gap-2">
            {accreditations.map((a) => (
              <li
                key={a.short}
                title={a.name}
                className="rounded-md border border-white/22 px-2.5 py-1 text-[0.7rem] font-semibold tracking-[0.07em] text-white/70"
              >
                {a.short}
              </li>
            ))}
          </ul>
              <div className="mt-5"><YourOffice compact /></div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8rem] text-white/55">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <span>© {year} {brand.name}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      rel="noopener noreferrer"
      target="_blank"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/75 transition-colors hover:border-white/50 hover:text-white"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        {children}
      </svg>
    </a>
  );
}
