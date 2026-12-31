import Link from "next/link";

/**
 * The real Maximus wordmark, as supplied: the mark and "Education & Migration"
 * lockup in one SVG, dark for light backgrounds and reversed for dark ones.
 * Both files live in /public/img. It used to be a placeholder square with an
 * "M" drawn into it, which is not the company's logo.
 *
 * Plain <img> rather than next/image: these are vectors, so there is nothing
 * for the optimizer to resize, and it avoids turning on SVG processing.
 */
export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center"
      aria-label="Maximus Education & Migration — home"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={variant === "light" ? "/img/logo-light.svg" : "/img/logo-dark.svg"}
        alt="Maximus Education & Migration"
        width={200}
        height={40}
        className="h-8 w-auto sm:h-9"
      />
    </Link>
  );
}
