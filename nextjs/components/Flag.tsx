import { flagArt } from "@/lib/flags";

/**
 * A country flag, drawn rather than typed. Pass an ISO code or the emoji the
 * content data holds. A country with no art renders nothing at all, which is
 * better than a bare "CA" sitting where a flag should be.
 *
 * Decorative by default: every flag on this site sits beside the country's
 * name in text, so announcing it again would only repeat that name.
 */
export function Flag({
  code,
  className = "",
  title,
}: {
  code: string;
  className?: string;
  title?: string;
}) {
  const art = flagArt(code);
  if (!art) return null;
  return (
    <svg
      viewBox="0 0 60 40"
      className={`mxflag ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: art }}
    />
  );
}
