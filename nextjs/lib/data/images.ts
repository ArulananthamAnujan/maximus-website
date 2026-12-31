/**
 * Photography.
 *
 * The real photographs from the Maximus CMS, copied into this project and
 * served from /img. They used to be hot-linked from cms.maximuseducation.com.au,
 * which made every page depend on a second host staying up and put the images
 * outside this site's own caching and deploy. Replace a file in public/img to
 * change a photograph; the paths below do not move.
 */

export const img = {
  /** Full-bleed hero photograph behind the home page headline. */
  hero: "/img/hero.jpg",
  /** Background of the "Get Free Counseling Today" band. */
  ctaBand: "/img/cta.jpg",

  /** Country photographs that exist today. */
  country: {
    "study-in-malaysia": "/img/malaysia.jpg",
    "study-in-australia": "/img/australia.jpg",
    "study-in-uk": "/img/uk.jpg",
  } as Record<string, string>,

  /**
   * Emblem graphics once sat on the destination cards. Every flag on the site
   * is now drawn as SVG (lib/flags.ts), which renders the same in every
   * browser, so there is nothing to fetch. Left in place because a country
   * may still want a crest of its own here one day.
   */
  countryGraphic: {} as Record<string, string | undefined>,

  /**
   * Students, offices and counseling sessions. Not tied to any one country,
   * so they stand in wherever a specific photograph does not exist yet.
   */
  people: [
    "/img/people1.jpg", "/img/people2.jpg", "/img/people3.jpg", "/img/people4.jpg",
    "/img/office1.jpg", "/img/office2.jpg", "/img/office3.jpg", "/img/office4.jpg",
  ],

  /** The four-photo row on About. */
  aboutGallery: [
    "/img/office1.jpg", "/img/office2.jpg", "/img/office3.jpg", "/img/office4.jpg",
  ],

  /** Mission / Vision / Goal cards on About. */
  mission: "/img/mission.jpg",
  vision: "/img/vision.jpg",
  goal: "/img/goal.jpg",

  /** The Study in Europe card, which has no single country photograph. */
  europe: "/img/extra1.jpg",

  /** Director's portrait for the welcome message. */
  director: "/img/director.png",

  /**
   * Student portraits. The CMS held generic silhouettes rather than real
   * photographs, so the cards draw the student's initials instead, which at
   * least says who is speaking. Add a real portrait here and it takes over.
   */
  avatars: {} as Record<string, string | undefined>,
};

/** The 16 partner institution logos. */
export const partnerLogos: string[] = Array.from(
  { length: 16 },
  (_, i) => `/img/partner-${String(i).padStart(2, "0")}.png`
);

/**
 * A photograph for any country card: the real one where it exists, otherwise
 * a distinct picture from the people set. Assigned by position rather than by
 * hashing the slug, because hashing gave three destination cards the same
 * photograph on the home page.
 */
const assigned = new Map<string, string>();
export function countryPhoto(slug: string): string {
  if (img.country[slug]) return img.country[slug];
  if (!assigned.has(slug)) {
    const taken = new Set(assigned.values());
    const free = img.people.find((p) => !taken.has(p)) ?? img.people[assigned.size % img.people.length];
    assigned.set(slug, free);
  }
  return assigned.get(slug) as string;
}

/** The flag graphic for a country card, if one exists on the CMS. */
export function countryGraphic(slug: string): string | undefined {
  return img.countryGraphic[slug];
}

/**
 * A picture for any other spot. Hashing the seed collided often enough that
 * two news cards side by side showed the same photograph, so pictures are
 * handed out in turn and only repeat once the set is used up.
 */
const handedOut = new Map<string, string>();
export function photoFor(seed: string): string {
  if (!handedOut.has(seed)) {
    const taken = new Set(handedOut.values());
    const free =
      img.people.find((p) => !taken.has(p)) ??
      img.people[handedOut.size % img.people.length];
    handedOut.set(seed, free);
  }
  return handedOut.get(seed) as string;
}
