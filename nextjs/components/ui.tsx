import Link from "next/link";
import type { ReactNode } from "react";

/* ---------------------------------------------------------------- */
/*  Layout primitives                                               */
/* ---------------------------------------------------------------- */

export function Container({
  children,
  className = "",
  width = "normal",
}: {
  children: ReactNode;
  className?: string;
  width?: "normal" | "narrow" | "wide";
}) {
  const max =
    width === "narrow" ? "max-w-[820px]" : width === "wide" ? "max-w-[1400px]" : "max-w-[1240px]";
  return <div className={`${max} mx-auto px-5 sm:px-7 lg:px-[22px] ${className}`}>{children}</div>;
}

export function Section({
  children,
  id,
  tone = "white",
  className = "",
  width = "normal",
  watermark,
}: {
  children: ReactNode;
  id?: string;
  tone?: "white" | "mist" | "rise" | "fall" | "navy" | "orange";
  className?: string;
  width?: "normal" | "narrow" | "wide";
  /** The big faint numeral in the corner, as on the reviewed build. */
  watermark?: string;
}) {
  const tones = {
    white: "mx-about-wrap",
    mist: "mx-ev",
    /* The two gradient tints from the review build: cool grey lifting to white
       under the destinations, white settling into grey under the stories. */
    rise: "mx-dest-wrap",
    fall: "mx-tst",
    navy: "mx-proc",
    orange: "bg-orange text-white",
  } as const;
  return (
    <section id={id} className={`mx-sec ${tones[tone]} ${className}`}>
      {watermark ? (
        <span className="mx-wm" aria-hidden>
          {watermark}
        </span>
      ) : null}
      <Container width={width}>{children}</Container>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/*  Typography                                                      */
/* ---------------------------------------------------------------- */

/** Small label above a section heading. Plain text, never a heading tag. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mx-eyebrow${light ? " mx-light" : ""}`}>
      {children}
    </p>
  );
}

export function H2({
  children,
  className = "",
  size = "display",
}: {
  children: ReactNode;
  className?: string;
  /** "display" is the section heading. "sm" is for an H2 inside a card or
   *  side box: a text-size utility cannot override .mx-h2, which is declared
   *  later in the stylesheet, so the variant is chosen here rather than
   *  patched on — that mismatch was rendering "Scholarships for you" at
   *  display size inside a 240px box, clipped by 93px. */
  size?: "display" | "sm";
}) {
  return <h2 className={`${size === "sm" ? "mx-h2-sm" : "mx-h2"} ${className}`}>{children}</h2>;
}

export function H3({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={`text-[1.05rem] font-semibold tracking-[-0.01em] ${className}`}>{children}</h3>
  );
}

export function Lede({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mx-lede ${className}`}>{children}</p>;
}

/* ---------------------------------------------------------------- */
/*  Buttons                                                         */
/* ---------------------------------------------------------------- */

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "navy" | "ghost" | "white";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed";

const buttonVariants = {
  primary:
    "bg-orange text-white hover:bg-orange-deep shadow-[0_1px_2px_rgba(203,98,43,0.2)] hover:shadow-[0_6px_18px_-6px_rgba(203,98,43,0.55)]",
  navy: "bg-navy text-white hover:bg-navy-deep",
  ghost: "border border-line bg-white text-navy hover:border-sky hover:bg-sky-soft",
  white: "bg-white text-navy hover:bg-mist",
} as const;

const buttonSizes = { md: "px-5 py-2.5 text-[0.93rem]", lg: "px-6 py-3.5 text-[1rem]" } as const;

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} data-tap>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} data-tap>
      {children}
    </button>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path
        d="M3 8h9M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/*  Cards                                                           */
/* ---------------------------------------------------------------- */

export function Card({
  children,
  className = "",
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <As
      className={`rounded-[12px] border border-line bg-white p-6 shadow-[var(--shadow-card)] ${className}`}
    >
      {children}
    </As>
  );
}

export function LinkCard({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-tap
      className={`group block rounded-[12px] border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky hover:shadow-[var(--shadow-lift)] ${className}`}
    >
      {children}
    </Link>
  );
}

/* Photo and Avatar live in their own client component so a remote image
   that fails to load can fall back to the branded block. */
export { Photo, Avatar } from "./Photo";

/* ---------------------------------------------------------------- */
/*  Stats and badges                                                 */
/* ---------------------------------------------------------------- */

export function StatBlock({
  value,
  label,
  light = false,
}: {
  value: string;
  label: string;
  light?: boolean;
}) {
  return (
    <div>
      <p
        className={`text-[2rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2.4rem] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {value}
      </p>
      <p className={`mt-2 text-[0.84rem] ${light ? "text-white/75" : "text-ink-mute"}`}>{label}</p>
    </div>
  );
}

export function Badge({
  children,
  tone = "sky",
}: {
  children: ReactNode;
  tone?: "sky" | "orange" | "line";
}) {
  const tones = {
    sky: "bg-sky-soft text-navy",
    orange: "bg-orange-soft text-orange-deep",
    line: "bg-mist text-ink-mute",
  } as const;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.72rem] font-semibold tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/** Accreditation logo row. Replace the wordmarks with real logo files. */
export function AccreditationRow({
  items,
  light = false,
}: {
  items: { short: string; name: string }[];
  light?: boolean;
}) {
  return (
    <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {items.map((a) => (
        <li
          key={a.short}
          title={a.name}
          className={`rounded-md border px-3 py-1.5 text-[0.74rem] font-semibold tracking-[0.06em] ${
            light ? "border-white/25 text-white/80" : "border-line text-ink-mute"
          }`}
        >
          {a.short}
        </li>
      ))}
    </ul>
  );
}

/** Source line under any figure a student could act on (plan, p.8). */
export function SourceNote({
  year,
  source,
  className = "",
}: {
  year?: string;
  source?: string;
  className?: string;
}) {
  if (!source && !year) return null;
  return (
    <p className={`mt-1.5 text-[0.72rem] text-ink-mute ${className}`}>
      {year ? `${year} figure` : null}
      {year && source ? " · " : null}
      {source ? `Source: ${source}` : null}
    </p>
  );
}
