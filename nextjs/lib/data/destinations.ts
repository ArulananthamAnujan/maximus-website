import { coreCountries } from "./countries";
import { countryPhoto, img } from "./images";

/**
 * The 7 destinations shown on the home page and in the header dropdown.
 * Six single countries plus the Study in Europe hub, which stands in for the
 * 7 European country pages (plan, p.4).
 */
export type DestinationCard = {
  href: string;
  name: string;
  flag: string;
  blurb: string;
  seed: string;
  photo: string;
};

export const destinationCards: DestinationCard[] = [
  ...coreCountries.map((c) => ({
    href: `/${c.slug}`,
    name: c.name,
    flag: c.flag,
    blurb: c.blurb,
    seed: c.slug,
    photo: countryPhoto(c.slug),
  })),
  {
    href: "/study-in-europe",
    name: "Study in Europe",
    flag: "🇪🇺",
    blurb:
      "Seven countries, low or no tuition, Schengen travel and English-taught degrees.",
    seed: "study-in-europe",
    photo: img.people[2],
  },
];
