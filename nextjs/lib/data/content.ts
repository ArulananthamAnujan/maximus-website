import type {
  MxEvent, SuccessStory, MediaItem, PressRelease, Author, Faq, Scholarship,
} from "./types";
import { img } from "./images";

/* ------------------------------------------------------------------ */
/*  Services (plan, p.7 section 5 and p.10)                            */
/* ------------------------------------------------------------------ */

export const services = [
  {
    slug: "student-counseling",
    title: "Student Counseling",
    short: "A free session where we look at your results and tell you what is realistic.",
    body: "You sit with a counselor for about 45 minutes. We go through your academic results, your budget and what you want to do after you graduate, and tell you which destinations and courses are actually within reach. If your plan will not work, we say so in the first session, not after you have paid anything.",
  },
  {
    slug: "course-and-university-selection",
    title: "Course and University Selection",
    short: "A shortlist built around your grades, budget and work plans, not around commission.",
    body: "We build a shortlist of three to five programs with the entry requirement, the fee, the intake and the post-study work rights set out side by side. You choose from that list knowing what each option costs and where it leads.",
  },
  {
    slug: "university-admission",
    title: "University Admission",
    short: "Application, documents, offer letter and deposit, handled end to end.",
    body: "We prepare the application, check every document before it goes, follow up with the admissions office and keep you updated. You hear from us when something moves, and you hear from us when nothing has moved for a week.",
  },
  {
    slug: "scholarship-support",
    title: "Scholarship Support",
    short: "Finding the awards you qualify for and preparing the application properly.",
    body: "Most students miss scholarships because of deadlines, not because of grades. We track the windows for government and university awards across all thirteen destinations, tell you which ones you can realistically win, and help you prepare the documents in time.",
  },
  {
    slug: "visa-application-guidance",
    title: "Visa Application Guidance",
    short: "Financial documents, statement of purpose, biometrics and submission.",
    body: "This is where most applications are lost. We review your funds and sponsor documents against the official requirement, work through your statement of purpose with you, and prepare the file before it is submitted. If a refusal happens, we read the refusal letter with you and fix the cause before reapplying.",
  },
  {
    slug: "pre-departure-briefing",
    title: "Pre-departure Briefing",
    short: "What to pack, what to expect and what to do in your first week.",
    body: "Before each intake we run a briefing for departing students: airport and immigration, accommodation, bank account, SIM, transport card, registering with the university, and the mistakes students make in the first month. Parents are welcome.",
  },
];

/* ------------------------------------------------------------------ */
/*  Events                                                             */
/* ------------------------------------------------------------------ */

export const events: MxEvent[] = [
  {
    slug: "canada-spot-assessment-dhaka",
    title: "Canada Spot Assessment Day — Dhaka",
    date: "2027-02-14",
    venue: "Maximus Banani Office",
    city: "Dhaka",
    countries: ["study-in-canada"],
    type: "Spot assessment",
    summary:
      "Bring your transcripts and IELTS result and get an on-the-spot assessment for September 2027 college and university intakes. Representatives from partner institutions attend.",
  },
  {
    slug: "uk-january-intake-seminar-dhaka",
    title: "UK January Intake Seminar — Dhaka",
    date: "2027-02-21",
    venue: "Maximus Dhaka Office",
    city: "Dhaka",
    countries: ["study-in-uk"],
    type: "Seminar",
    summary:
      "A walkthrough of the UK January intake: choosing a university, the CAS process, and the 28-day maintenance rule that causes most refusals.",
  },
  {
    slug: "study-in-europe-webinar",
    title: "Study in Europe Webinar — Tuition, Scholarships and Schengen",
    date: "2027-03-06",
    venue: "Online (Zoom)",
    city: "Online",
    countries: [
      "study-in-germany", "study-in-finland", "study-in-norway",
      "study-in-lithuania", "study-in-hungary", "study-in-romania",
      "study-in-netherlands",
    ],
    type: "Webinar",
    summary:
      "One session covering all seven European destinations: where tuition is free, where scholarships cover it, and what the blocked account actually requires.",
  },
  {
    slug: "australia-education-fair-melbourne",
    title: "Australia Education Fair — Melbourne",
    date: "2027-03-20",
    venue: "Maximus Melbourne Office",
    city: "Melbourne",
    countries: ["study-in-australia"],
    type: "Education fair",
    summary:
      "Meet representatives from Australian universities and regional campuses for the July 2027 intake, and get your Genuine Student statement reviewed on the day.",
  },
  {
    slug: "south-korea-gks-briefing",
    title: "Global Korea Scholarship Briefing",
    date: "2027-01-17",
    venue: "Maximus Dhaka Office",
    city: "Dhaka",
    countries: ["study-in-south-korea"],
    type: "Seminar",
    summary:
      "How the GKS application works, what the selection panel looks for, and the document timeline you need to start in November.",
    past: true,
  },
  {
    slug: "malaysia-spot-assessment-dhaka",
    title: "Malaysia Spot Assessment — Dhaka",
    date: "2026-11-29",
    venue: "Maximus Banani Office",
    city: "Dhaka",
    countries: ["study-in-malaysia"],
    type: "Spot assessment",
    summary:
      "On-the-spot offers for the January 2027 intake at partner universities in Kuala Lumpur and Subang Jaya.",
    past: true,
  },
];

/* The two events Maximus actually ran, listed on the old site. */
events.push(
  {
    slug: "spot-assessment-day-2026-australia-uk-new-zealand",
    title: "Study Abroad Spot Assessment Day 2026 — Australia, UK and New Zealand",
    date: "2026-04-04",
    venue: "Maximus Dhaka Office",
    city: "Dhaka",
    countries: ["study-in-australia", "study-in-uk", "study-in-new-zealand"],
    type: "Spot assessment",
    summary:
      "On-the-spot assessment with institution representatives for Australia, the UK and New Zealand. Students brought transcripts and English test results and left with an indicative offer position.",
    past: true,
  },
  {
    slug: "south-korea-scholarships-spot-assessment-day",
    title: "South Korea Scholarships and Spot Assessment Day",
    date: "2026-04-10",
    venue: "Maximus Dhaka Office",
    city: "Dhaka",
    countries: ["study-in-south-korea"],
    type: "Spot assessment",
    summary:
      "A session on Korean government and university scholarships, with on-the-spot assessment for the following intake.",
    past: true,
  }
);

export const upcomingEvents = events.filter((e) => !e.past);
export const pastEvents = events.filter((e) => e.past);

export function eventsForCountry(slug: string) {
  return events.filter((e) => e.countries.includes(slug));
}

/* ------------------------------------------------------------------ */
/*  Success stories                                                    */
/*                                                                     */
/*  These are the five students already published on the current site,  */
/*  with their own avatars. The `quote` lines here are outcome          */
/*  summaries we wrote, not their words, and render without quotation   */
/*  marks (`paraphrase: true`). Paste each student's real wording from  */
/*  the CMS and set `paraphrase: false` so the card shows it as a quote.*/
/* ------------------------------------------------------------------ */

export const successStories: SuccessStory[] = [
  {
    slug: "rashika-caldera", consent: true, paraphrase: true,
    student: "Rashika Caldera", countrySlug: "study-in-new-zealand",
    university: "The University of Auckland", course: "Student visa — family visas granted",
    kind: "review", rating: 5, avatar: img.avatars["rashika-caldera"],
    quote: "Visas granted for Rashika and her family, from first consultation through to the grant letter.",
  },
  {
    slug: "faisal-murshed", consent: true, paraphrase: true,
    student: "Faisal Murshed", countrySlug: "study-in-australia",
    university: "RMIT University", course: "Student visa granted",
    kind: "review", rating: 5, avatar: img.avatars["faisal-murshed"],
    quote: "Admission and student visa for RMIT, handled end to end.",
  },
  {
    slug: "fazilatun-nesa-fizma", consent: true, paraphrase: true,
    student: "Fazilatun Nesa Fizma", countrySlug: "study-in-australia",
    university: "University of Tasmania", course: "Application to visa in two months",
    kind: "review", rating: 5, avatar: img.avatars["fazilatun-nesa-fizma"],
    quote: "Application to visa approval completed inside two months.",
  },
  {
    slug: "tamim-nur-rahman", consent: true, paraphrase: true,
    student: "Tamim Nur Rahman", countrySlug: "study-in-australia",
    university: "Central Queensland University", course: "Master of Information Technology",
    kind: "review", rating: 5, avatar: img.avatars["tamim-nur-rahman"],
    quote: "A complex case: admission to a Master of IT and a student visa granted.",
  },
  {
    slug: "alim-gharami", consent: true, paraphrase: true,
    student: "Alim Gharami", countrySlug: "study-in-uk",
    university: "Ravensbourne University", course: "UK student visa granted",
    kind: "review", rating: 5, avatar: img.avatars["alim-gharami"],
    quote: "Supported from the first consultation through to the UK student visa.",
  },
];

export function storiesForCountry(slug: string) {
  return successStories.filter((s) => s.countrySlug === slug);
}

/* ------------------------------------------------------------------ */
/*  Media & Press — PLACEHOLDER ROWS, replace with real coverage       */
/* ------------------------------------------------------------------ */

export const mediaItems: MediaItem[] = [
  /* The old site carries no third-party press coverage, so there is nothing
     to bring across. Rather than invent outlets and headlines, the Media page
     stands with an honest empty state until real coverage exists. Add rows
     here as they appear and the page fills itself. */
];

export const pressReleases: PressRelease[] = [
  {
    slug: "victoria-skilled-migration-program-open",
    title: "Victoria's 2024–2025 Skilled Migration Program Now Open",
    date: "2024-08-14",
    summary:
      "Victoria opened its skilled migration nomination program for 2024–2025. Our registered migration agent in Melbourne reviewed the occupation lists and nomination criteria for clients already holding a skills assessment.",
  },
  {
    slug: "south-australia-skilled-migration-program-open",
    title: "South Australia's 2024–2025 Skilled Migration Program Now Open",
    date: "2024-08-16",
    summary:
      "South Australia followed with its own 2024–2025 nomination program, including its pathways for international graduates of South Australian institutions.",
  },
];

/* ------------------------------------------------------------------ */
/*  Blog authors and reviewers (E-E-A-T, plan p.16)                    */
/* ------------------------------------------------------------------ */

export const authors: Author[] = [
  { slug: "counselor-canada", name: "Counselor name", role: "Senior Counselor — Canada", years: "8 years", countries: "Canada, USA", bio: "Replace with the counselor's real bio: how long they have worked on this destination, how many files they have handled, and what they specialise in." },
  { slug: "counselor-uk", name: "Counselor name", role: "Senior Counselor — UK and Europe", years: "6 years", countries: "UK, Germany, Netherlands", bio: "Replace with the counselor's real bio." },
  { slug: "migration-agent", name: "Agent name", role: "Registered Migration Agent", years: "11 years", countries: "Australia", bio: "Replace with the agent's real bio and MARA registration number." },
];

export function getAuthor(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug);
}

/* ------------------------------------------------------------------ */
/*  Site-wide scholarships page                                        */
/* ------------------------------------------------------------------ */

export const flagshipScholarships: Scholarship[] = [
  { name: "Global Korea Scholarship (GKS)", who: "Bachelor's and master's applicants with strong results", body: "Tuition, a monthly stipend, airfare and a year of Korean language study, funded by the Korean government. Applications usually open February to March.", countrySlug: "study-in-south-korea" },
  { name: "Stipendium Hungaricum", who: "Bangladeshi applicants at all levels", body: "Full tuition, a monthly stipend and an accommodation contribution. Bangladesh is a partner country and the window usually closes in mid-January.", countrySlug: "study-in-hungary" },
  { name: "Chevening Scholarship", who: "Applicants with at least two years of work experience", body: "A fully funded UK master's including tuition, living costs and flights. Applications open around August.", countrySlug: "study-in-uk" },
  { name: "Finnish university tuition scholarships", who: "Admitted non-EU students", body: "Most Finnish universities award 50 to 100 percent of tuition with the admission decision, with no separate application.", countrySlug: "study-in-finland" },
  { name: "DAAD Scholarships", who: "Master's and PhD applicants, often with work experience", body: "A monthly stipend plus travel and insurance for study in Germany. Fixed and early application windows.", countrySlug: "study-in-germany" },
  { name: "Holland Scholarship", who: "First-year bachelor's and master's students", body: "Around EUR 5,000 towards your first year in the Netherlands. Applications usually close in February.", countrySlug: "study-in-netherlands" },
  { name: "Romanian Government Scholarships", who: "Non-EU applicants", body: "Tuition, accommodation and a monthly allowance, through a fixed annual cycle that usually closes in March.", countrySlug: "study-in-romania" },
  { name: "University merit scholarships", who: "Students with strong HSC, Diploma or Bachelor results", body: "Partial fee reductions offered directly by universities in every destination we work with, often awarded automatically from your application.", countrySlug: undefined },
];

/* ------------------------------------------------------------------ */
/*  Site-wide FAQ page (plan, p.6)                                     */
/* ------------------------------------------------------------------ */

export const siteFaqs: { group: string; items: Faq[] }[] = [
  {
    group: "Getting started",
    items: [
      { q: "Is counseling at Maximus free?", a: "Yes. Counseling, course and university selection, admission support and visa guidance are free. You pay university and government fees directly to those bodies, never through us." },
      { q: "When should I start my application?", a: "Nine to twelve months before your intake. Admission takes four to eight weeks, the visa takes another four to twelve, and scholarship deadlines usually fall six months before the course starts." },
      { q: "What do I need for the first session?", a: "Your transcripts and certificates, your passport if you have one, and your IELTS or PTE result if you have sat it. If you have none of these yet, come anyway." },
      { q: "Can I apply without IELTS?", a: "For some destinations, yes. Malaysia, Romania and parts of Europe accept a Medium of Instruction letter or an internal test. For Canada, Australia and the UK we almost always recommend sitting the test, because the visa decision is stronger with it." },
    ],
  },
  {
    group: "Money",
    items: [
      { q: "How much money do I need in the bank?", a: "It depends on the destination. The UK asks for your first-year tuition plus nine months of living costs held for 28 days. Canada asks for tuition plus a GIC. Germany asks for a blocked account. Your counselor will give you the current figure for your destination, because these change." },
      { q: "Can my uncle or relative sponsor me?", a: "Usually yes, with the right relationship evidence and the right type of account. Rules differ by country, so bring the sponsor's details to the first session rather than assuming." },
      { q: "Can part-time work cover my fees?", a: "No. Part-time work covers part of your living costs, not your tuition. Any agent who tells you otherwise is setting you up for a refusal." },
      { q: "Are scholarships realistic for an average student?", a: "Partial scholarships, yes, in most destinations. Full scholarships like GKS, Stipendium Hungaricum and Chevening are competitive and need strong results or work experience." },
    ],
  },
  {
    group: "Visas",
    items: [
      { q: "What is the most common reason for a student visa refusal?", a: "Financial documents that do not meet the requirement, and statements of purpose that do not explain why this course, this country and what comes next. Both are fixable before you submit." },
      { q: "If my visa is refused, can I reapply?", a: "Yes. The refusal letter sets out the reasons. We read it with you, fix the cause, and reapply. Reapplying without addressing the reason usually fails again." },
      { q: "Can I take my spouse with me?", a: "Dependant rules have tightened in the UK, Canada and Australia, and now usually apply only to research postgraduate and doctoral students. Check for your specific course before planning." },
      { q: "How long does a student visa take?", a: "Between three weeks and three months depending on the destination and the time of year. Each country page on this site gives the current range and the official source." },
    ],
  },
  {
    group: "About Maximus",
    items: [
      { q: "How long has Maximus been operating?", a: "Since 2014, with 3,100 visa successes across thirteen destinations." },
      { q: "Which accreditations do you hold?", a: "FADCAB, ASIC (Australian Securities & Investments Commission), QEAC Australia and ISANA, and we have a Registered Migration Agent on staff." },
      { q: "Do you only work with certain universities?", a: "We work with partner institutions across all thirteen destinations, and we will tell you when the right option for you is one we do not represent." },
      { q: "Can I book an online session instead of visiting an office?", a: "Yes. Choose virtual counseling on the booking form and a counselor will call you at the time you pick." },
    ],
  },
];
