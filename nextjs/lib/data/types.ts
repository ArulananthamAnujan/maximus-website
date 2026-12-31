/**
 * Content types.
 *
 * Every figure that a student could act on — tuition, living cost, proof of
 * funds, processing time, ranking — is a `Fact`, not a bare string. A Fact
 * carries the year it refers to and the official body it must be checked
 * against, and `verified` stays false until a counselor has confirmed it
 * against that source (plan, p.8: "All fees, rankings and visa figures must
 * show the year and be checked against official sources before publishing").
 *
 * `npm run content:check` lists every Fact still sitting at verified: false.
 */
export interface Fact {
  label: string;
  value: string;
  year?: string;
  /** Official body or page the figure must be checked against. */
  source?: string;
  sourceUrl?: string;
  verified?: boolean;
}

export interface WhyCard {
  title: string;
  body: string;
}

export interface University {
  name: string;
  city: string;
  ranking?: string;
  rankingYear?: string;
  rankingSource?: string;
}

export interface CostRow {
  level: string;
  tuition: string;
  note?: string;
}

export interface VisaStep {
  title: string;
  body: string;
}

export interface Intake {
  name: string;
  months: string;
  applyBy: string;
  note?: string;
}

export interface Scholarship {
  name: string;
  who: string;
  body: string;
  countrySlug?: string;
}

export interface City {
  name: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Country {
  /** URL segment, e.g. "study-in-canada". */
  slug: string;
  /** Plain country name used in headings, e.g. "Canada". */
  name: string;
  /** Name inside a sentence, e.g. "the UK". Defaults to `name`. */
  theName?: string;
  /** Adjective for student groups, e.g. "Canada students". */
  flag: string;
  region: "europe" | "core";
  /** Shown in the header dropdown and the mobile country sheet. */
  inHeader: boolean;
  /** One line used on destination cards and the Europe hub. */
  blurb: string;
  /** Opening paragraph under the H1. Two or three short sentences. */
  intro: string;

  whyCards: WhyCard[];
  education: Fact[];
  countryStats: Fact[];
  weather: Fact[];

  popularSubjects: string[];
  universities: University[];

  costs: CostRow[];
  livingCost: Fact;
  currency: { code: string; name: string };

  visaName: string;
  visaSteps: VisaStep[];
  visaDocuments: string[];
  proofOfFunds: Fact;
  processingTime: Fact;

  intakes: Intake[];
  englishRequirement: string;
  noIeltsOption?: string;

  scholarships: Scholarship[];

  jobSectors: string[];
  partTimeWork: Fact;
  postStudyWork: Fact;

  cities: City[];
  studentLife: string;

  faqs: Faq[];

  /** Europe hub quick-facts strip (plan, p.9 section 6). */
  hubFacts?: string[];
}

export interface Course {
  slug: string;
  name: string;
  university: string;
  city: string;
  countrySlug: string;
  level: StudyLevel;
  subject: string;
  durationMonths: number;
  intakeMonths: string[];
  tuitionPerYear: number;
  currency: string;
  tuitionYear: string;
  entryRequirement: string;
  englishTest: string[];
  scholarshipAvailable: boolean;
  overview: string;
}

export type StudyLevel =
  | "Foundation"
  | "Diploma"
  | "Bachelor"
  | "Master's"
  | "PhD"
  | "Language program";

export const STUDY_LEVELS: StudyLevel[] = [
  "Foundation",
  "Diploma",
  "Bachelor",
  "Master's",
  "PhD",
  "Language program",
];

export interface Office {
  slug: string;
  placeholder?: boolean;
  area: string;
  /** ISO country code, used to show a visitor the office in their country. */
  countryCode: string;
  country: string;
  /** Second number where the office publishes one. */
  phone2?: string;
  /** True while the opening hours are our assumption, not published. */
  hoursUnconfirmed?: boolean;
  name: string;
  address: string;
  city: string;
  postcode: string;
  phone: string;
  email: string;
  hours: string;
  mapQuery: string;
  geo: { lat: number; lng: number };
  team: { name: string; role: string; countries: string }[];
  strengths: string[];
  faqs: Faq[];
  intro: string;
}

export interface MxEvent {
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  venue: string;
  city: string;
  countries: string[];
  type: "Spot assessment" | "Seminar" | "Education fair" | "Webinar";
  summary: string;
  past?: boolean;
}

export interface SuccessStory {
  slug: string;
  /** Sample row shipped with the build. Must be replaced with a real,
   *  consented story before launch — `npm run content:check` lists these. */
  placeholder?: boolean;
  student: string;
  countrySlug: string;
  university: string;
  course: string;
  quote: string;
  /** True when `quote` is an outcome line we wrote, not the student's own
   *  words. Rendered without quotation marks so nobody is misquoted.
   *  Paste the student's real words from the CMS and set this false. */
  paraphrase?: boolean;
  /** Avatar URL. */
  avatar?: string;
  kind: "video" | "written" | "review";
  rating?: number;
  consent: true;
}

export interface MediaItem {
  slug: string;
  placeholder?: boolean;
  outlet: string;
  headline: string;
  date: string;
  type: "TV" | "Print" | "Online";
  url?: string;
  summary: string;
}

export interface PressRelease {
  slug: string;
  placeholder?: boolean;
  title: string;
  date: string;
  summary: string;
}

export interface Author {
  slug: string;
  name: string;
  role: string;
  years: string;
  countries: string;
  bio: string;
}

export interface Post {
  slug: string;
  title: string;
  kind: "guide" | "news";
  published: string;
  updated: string;
  authorSlug: string;
  reviewerSlug: string;
  countrySlug?: string;
  excerpt: string;
  quickAnswer: string;
  sections: { heading: string; body: string[] }[];
  tip?: string;
  faqs: Faq[];
  sources: { label: string; url: string }[];
}
