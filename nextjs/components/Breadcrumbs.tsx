import Link from "next/link";
import { JsonLd, breadcrumbSchema } from "./Schema";

export type Crumb = { name: string; href: string };

/** Breadcrumbs on every inner page (plan, p.12), with matching schema. */
export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const all: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  const muted = light ? "text-white/60" : "text-ink-mute";
  const current = light ? "text-white/90" : "text-ink-soft";

  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className={`text-[0.8rem] ${muted}`}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span className={current} aria-current="page">{c.name}</span>
                ) : (
                  <>
                    <Link href={c.href} className="transition-colors hover:underline">
                      {c.name}
                    </Link>
                    <span aria-hidden className="opacity-50">›</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
