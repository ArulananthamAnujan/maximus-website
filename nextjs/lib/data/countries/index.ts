import type { Country } from "../types";
import { canada } from "./canada";
import { southKorea } from "./south-korea";
import { australia } from "./australia";
import { malaysia } from "./malaysia";
import { newZealand } from "./new-zealand";
import { uk } from "./uk";
import { norway } from "./norway";
import { finland } from "./finland";
import { germany } from "./germany";
import { lithuania } from "./lithuania";
import { hungary } from "./hungary";
import { romania } from "./romania";
import { netherlands } from "./netherlands";

/** Order used on the destinations hub and the home page cards. */
export const countries: Country[] = [
  canada,
  southKorea,
  australia,
  malaysia,
  newZealand,
  uk,
  germany,
  netherlands,
  finland,
  norway,
  lithuania,
  hungary,
  romania,
];

/** The 7 European countries, in the order the hub page lists them (plan, p.9). */
export const europeOrder = [
  "study-in-norway",
  "study-in-finland",
  "study-in-germany",
  "study-in-lithuania",
  "study-in-hungary",
  "study-in-romania",
  "study-in-netherlands",
];

export const europeanCountries: Country[] = europeOrder
  .map((slug) => countries.find((c) => c.slug === slug))
  .filter((c): c is Country => Boolean(c));

export const coreCountries: Country[] = countries.filter((c) => c.region === "core");

export function getCountry(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}

/** "the UK" / "the Netherlands" / "Canada" — for use inside a sentence. */
export function inSentence(c: Country): string {
  return c.theName ?? c.name;
}

/** Country slugs used by generateStaticParams and the sitemap. */
export const countrySlugs = countries.map((c) => c.slug);
