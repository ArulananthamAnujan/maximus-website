"use client";

import Image from "next/image";
import { useState } from "react";

/* ----------------------------------------------------------------
   Photo

   The site is photography-led, the way the current Maximus site is.
   Pass `src` and this renders a real optimized image; leave it out and it
   falls back to a quiet branded block rather than a grey box, so a page is
   never broken while a photograph is still being sourced.
   ---------------------------------------------------------------- */

const PHOTO_TONES = [
  "from-[#1C5A8C] to-[#2B9AD3]",
  "from-[#15466C] to-[#1C5A8C]",
  "from-[#2B9AD3] to-[#7cc3e8]",
  "from-[#CB622B] to-[#E68A24]",
  "from-[#0f3451] to-[#2B9AD3]",
];

export function Photo({
  seed,
  src,
  alt,
  label,
  className = "",
  ratio = "aspect-[4/3]",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  rounded = "rounded-[10px]",
}: {
  seed: string;
  /** Photograph URL. Omit for the fallback block. */
  src?: string;
  alt?: string;
  label?: string;
  className?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  rounded?: string;
}) {
  const [failed, setFailed] = useState(false);

  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const tone = PHOTO_TONES[hash % PHOTO_TONES.length];
  const angle = (hash % 5) * 9 - 18;

  if (src && !failed) {
    // The branded gradient sits behind the photograph, so a slow or missing
    // image degrades to something intentional rather than a blank box.
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${tone} ${rounded} ${ratio} ${className}`}
      >
        <Image
          src={src}
          alt={alt ?? label ?? ""}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className="object-cover"
        />
        {label ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/65 via-navy-ink/5 to-transparent" />
            <span className="absolute bottom-3 left-3 text-[0.82rem] font-semibold text-white">
              {label}
            </span>
          </>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${rounded} bg-gradient-to-br ${tone} ${ratio} ${className}`}
      role="img"
      aria-label={label ? `${label} — photograph to be added` : "Photograph to be added"}
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(var(--a), rgba(255,255,255,0.85) 0 1px, transparent 1px 14px)",
          ["--a" as string]: `${angle + 55}deg`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
      {label ? (
        <span className="absolute bottom-3 left-3 text-[0.78rem] font-medium text-white/90">
          {label}
        </span>
      ) : null}
    </div>
  );
}

/** Round portrait, for team members, blog authors and testimonial avatars. */
export function Avatar({
  src,
  name,
  size = 56,
  className = "",
}: {
  src?: string;
  name: string;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  if (!src || failed) {
    return (
      <span
        aria-hidden
        className={`flex shrink-0 items-center justify-center rounded-full bg-sky-soft font-semibold text-navy ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.34 }}
      >
        {initials}
      </span>
    );
  }

  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full bg-mist ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={name}
        fill
        sizes={`${size}px`}
        onError={() => setFailed(true)}
        className="object-cover"
      />
    </span>
  );
}



/**
 * The flag emblem that overlaps the bottom of a destination photograph, as on
 * the current site. Uses the CMS graphic where one exists; if that graphic is
 * missing or fails to load, the emoji flag takes its place so the card never
 * shows a broken image.
 */
export function CountryEmblem({
  country,
  graphic,
  className = "",
}: {
  country: { slug: string; name: string; flag: string };
  graphic?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showGraphic = Boolean(graphic) && !failed;

  return (
    <span
      className={`absolute -bottom-5 left-5 flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_4px_14px_-4px_rgba(15,52,81,0.45)] ${className}`}
    >
      {showGraphic ? (
        <span className="relative block h-full w-full">
          <Image
            src={graphic as string}
            alt={`${country.name} flag`}
            fill
            sizes="44px"
            onError={() => setFailed(true)}
            className="object-cover"
          />
        </span>
      ) : (
        <span aria-hidden className="text-[1.35rem] leading-none">
          {country.flag}
        </span>
      )}
    </span>
  );
}
