import Link from "next/link";

/**
 * Placeholder wordmark. Replace with the real logo files:
 * /public/logo.svg (dark text) and /public/logo-white.svg (reversed),
 * then swap the markup below for next/image.
 */
export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const main = variant === "light" ? "text-white" : "text-navy";
  const sub = variant === "light" ? "text-white/65" : "text-ink-mute";
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Maximus Education & Migration — home">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#1C5A8C" />
        <path d="M8 23V10l8 7 8-7v13" stroke="#E68A24" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <span className="leading-none">
        <span className={`block text-[1.02rem] font-semibold tracking-[-0.02em] ${main}`}>Maximus</span>
        <span className={`block text-[0.62rem] font-medium uppercase tracking-[0.17em] ${sub}`}>
          Education &amp; Migration
        </span>
      </span>
    </Link>
  );
}
