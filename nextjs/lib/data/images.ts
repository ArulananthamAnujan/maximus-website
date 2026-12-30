/**
 * Photography.
 *
 * These are the real photographs already on the Maximus CMS, reused here so
 * the rebuild is photography-led the way the current site is, rather than
 * sitting behind placeholders until a photo shoot happens.
 *
 * They are served straight from cms.maximuseducation.com.au and optimized by
 * this site's own next/image (the host is allowed in next.config.ts). Before
 * launch, decide whether to keep the CMS as the image host or move the files
 * into this project — see README, "Photography".
 */

const CMS = "https://cms.maximuseducation.com.au/admin/uploads/page";
const HOME = `${CMS}/maximus-education-and-migration`;
const ABOUT = `${CMS}/about-us`;

export const img = {
  /** Full-bleed hero photograph behind the home page headline. */
  hero: `${HOME}/1724137772HP7eU.jpg`,
  /** Background of the "Get Free Counseling Today" band. */
  ctaBand: `${HOME}/1725531561IBxub.jpg`,

  /** Country photographs that exist today. */
  country: {
    "study-in-malaysia": `${HOME}/1725531586PwXwJ.jpg`,
    "study-in-australia": `${HOME}/1725531619lLQgz.jpg`,
    "study-in-uk": `${HOME}/172553163079iym.jpg`,
  } as Record<string, string>,

  /**
   * The flag / emblem graphics that sit on the destination cards on the
   * current site. Countries without one fall back to the emoji flag.
   */
  countryGraphic: {
    "study-in-malaysia": `${HOME}/1724046397vd7XR.svg`,
    "study-in-australia": `${HOME}/1724046264PrrJ3.svg`,
    "study-in-uk": `${HOME}/1724680237iq2ky.png`,
  } as Record<string, string | undefined>,

  /**
   * Students, offices and counseling sessions. Not tied to any one country,
   * so they stand in wherever a specific photograph does not exist yet.
   */
  people: [
    `${HOME}/1725532471gOJbJ.jpg`,
    `${HOME}/1725532471lqDoh.jpg`,
    `${HOME}/1725532471DmKo1.jpg`,
    `${HOME}/1725532471F3OVa.jpg`,
    `${ABOUT}/1725535453NmzSa.jpg`,
    `${ABOUT}/17255354531bttR.jpg`,
    `${ABOUT}/1725535453VU6E5.jpg`,
    `${ABOUT}/17255354535KLal.jpg`,
  ],

  /** The four-photo row on About. */
  aboutGallery: [
    `${ABOUT}/1725535453NmzSa.jpg`,
    `${ABOUT}/17255354531bttR.jpg`,
    `${ABOUT}/1725535453VU6E5.jpg`,
    `${ABOUT}/17255354535KLal.jpg`,
  ],

  /** Mission / Vision / Goal cards on About. */
  mission: `${ABOUT}/1725537463dy74p.jpg`,
  vision: `${ABOUT}/1725537475zR8HF.jpg`,
  goal: `${ABOUT}/1725537485USpgi.jpg`,

  /** Director's portrait for the welcome message. */
  director: `${ABOUT}/1726046929PwuwQ.png`,

  /** Student avatars on the testimonial cards. */
  avatars: {
    "rashika-caldera": `${HOME}/17255316638eqma.svg`,
    "faisal-murshed": `${HOME}/1725531677tgHsb.svg`,
    "fazilatun-nesa-fizma": `${HOME}/1725531730aBZDn.svg`,
    "tamim-nur-rahman": `${HOME}/17255316998aFsR.svg`,
    "alim-gharami": `${HOME}/1725531708A6XLV.svg`,
  } as Record<string, string>,
};

/** The 16 partner institution logos already on the CMS. */
export const partnerLogos: string[] = [
  "1725533181RsiXi", "1725533181n4jO6", "17255331819L2cY", "1725533181jkv1X",
  "1725533181B3nzZ", "1725533188tNbKz", "17255331888ZYIo", "1725533188Wdb8G",
  "1725533188wfMUS", "1725533188xsnoL", "1725533198oC5e3", "172553319873uSk",
  "1725533198U66Vb", "1725533198ATshN", "17255331980VE3V", "1725533202BIPwd",
].map((id) => `${HOME}/${id}.png`);

/**
 * A photograph for any country card: the real one where it exists, otherwise
 * a stable pick from the people photographs so no card falls back to a
 * placeholder block. Add country photographs to `img.country` as they are
 * shot and they take over automatically.
 */
export function countryPhoto(slug: string): string {
  if (img.country[slug]) return img.country[slug];
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  return img.people[hash % img.people.length];
}

/** The flag graphic for a country card, if one exists on the CMS. */
export function countryGraphic(slug: string): string | undefined {
  return img.countryGraphic[slug];
}

/** A stable pick from the people photographs, for any other spot. */
export function photoFor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return img.people[hash % img.people.length];
}
