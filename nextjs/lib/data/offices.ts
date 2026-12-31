import type { Office } from "./types";

/**
 * PLACEHOLDER DATA — replace every address, phone number, email and team
 * member below with the real details before launch, and link each office to
 * its own Google Business Profile (plan, p.6 and p.10).
 * `npm run content:check` lists every row still marked placeholder.
 */
export const offices: Office[] = [
  {
    slug: "banani-dhaka",
    placeholder: true,
    area: "Banani",
    name: "Maximus Education & Migration — Banani (Head Office)",
    address: "House 7, Road 11, Banani",
    city: "Dhaka",
    postcode: "1213",
    phone: "+880 1700 000001",
    email: "banani@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am – 7:00pm. Closed Friday.",
    mapQuery: "Banani, Dhaka, Bangladesh",
    geo: { lat: 23.7937, lng: 90.4066 },
    intro:
      "Our head office in Banani handles applications for every destination we work with, and all registered migration agent matters. Walk in or book a slot — a counselor sits with you for 45 minutes, goes through your results, and tells you honestly what you can and cannot get.",
    team: [
      { name: "Counselor name", role: "Senior Counselor", countries: "Canada, UK" },
      { name: "Counselor name", role: "Counselor", countries: "Australia, New Zealand" },
      { name: "Counselor name", role: "Visa Officer", countries: "All destinations" },
    ],
    strengths: [
      "Serving students since 2014",
      "3,100 visa successes across 7 destinations",
      "Registered Migration Agent on site",
      "FADCAB, ASIC, QEAC Australia and ISANA accredited",
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "No, you can walk in during office hours. Booking a slot means a counselor is free the moment you arrive, which saves you waiting on a busy Saturday." },
      { q: "What should I bring to the first session?", a: "Your academic transcripts and certificates, your passport if you have one, and your IELTS or PTE result if you have sat it. If you have none of those yet, come anyway — the first session is about planning." },
      { q: "Is the counseling free?", a: "Yes. Counseling, course selection and admission support are free. You pay the university and the government fees directly, never to us." },
      { q: "Can my parents join the session?", a: "Yes, and we encourage it. Most of the financial questions are theirs, and it saves a second conversation at home." },
    ],
  },
  {
    slug: "dhanmondi-dhaka",
    placeholder: true,
    area: "Dhanmondi",
    name: "Maximus Education & Migration — Dhanmondi",
    address: "House 00, Road 27, Dhanmondi",
    city: "Dhaka",
    postcode: "1209",
    phone: "+880 1700 000002",
    email: "dhanmondi@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am – 7:00pm. Closed Friday.",
    mapQuery: "Dhanmondi, Dhaka, Bangladesh",
    geo: { lat: 23.7465, lng: 90.3760 },
    intro:
      "Our Dhanmondi office is the closest to most of the city's private universities and colleges. Students usually come here between classes, so evening slots fill first.",
    team: [
      { name: "Counselor name", role: "Branch Manager", countries: "Canada, Europe" },
      { name: "Counselor name", role: "Counselor", countries: "Malaysia, South Korea" },
    ],
    strengths: [
      "Serving students since 2014",
      "Close to Dhanmondi and Mohammadpur campuses",
      "Evening appointments available",
      "Full document and visa file preparation",
    ],
    faqs: [
      { q: "Do you open in the evening?", a: "Yes, until 7:00pm six days a week. Evening slots are the busiest, so book ahead if you can only come after class." },
      { q: "Which destinations does this office handle?", a: "All thirteen. Specialist counselors for Canada, Europe, Malaysia and South Korea sit here, and Australia files are reviewed with the Banani team." },
      { q: "Can I submit documents here for a file started at another branch?", a: "Yes. Your file is shared across offices, so you can hand documents to whichever branch is convenient." },
    ],
  },
  {
    slug: "chattogram",
    placeholder: true,
    area: "Chattogram",
    name: "Maximus Education & Migration — Chattogram",
    address: "Level 0, GEC Circle",
    city: "Chattogram",
    postcode: "4000",
    phone: "+880 1700 000003",
    email: "chattogram@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am – 7:00pm. Closed Friday.",
    mapQuery: "GEC Circle, Chattogram, Bangladesh",
    geo: { lat: 22.3600, lng: 91.8215 },
    intro:
      "Our Chattogram office means you do not have to travel to Dhaka to start an application. Document collection, counseling and visa file preparation all happen here, and interviews with university representatives are arranged on site.",
    team: [
      { name: "Counselor name", role: "Branch Manager", countries: "All destinations" },
      { name: "Counselor name", role: "Counselor", countries: "UK, Malaysia" },
    ],
    strengths: [
      "The full application handled locally, no Dhaka trip needed",
      "Serving students since 2014",
      "Regular university representative visits",
      "Pre-departure briefing before every intake",
    ],
    faqs: [
      { q: "Do I have to go to Dhaka at any point?", a: "Only for biometrics, the medical and the visa centre appointment, which are all in Dhaka for most destinations. Everything else is handled here." },
      { q: "Do university representatives visit Chattogram?", a: "Yes, several times each intake. We tell you in advance so you can meet them and sometimes get a spot assessment on the day." },
      { q: "Can I start here and finish at the Dhaka office?", a: "Yes, your file moves with you." },
    ],
  },
  {
    slug: "sylhet",
    placeholder: true,
    area: "Sylhet",
    name: "Maximus Education & Migration — Sylhet",
    address: "Level 0, Zindabazar",
    city: "Sylhet",
    postcode: "3100",
    phone: "+880 1700 000004",
    email: "sylhet@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am – 7:00pm. Closed Friday.",
    mapQuery: "Zindabazar, Sylhet, Bangladesh",
    geo: { lat: 24.8949, lng: 91.8687 },
    intro:
      "Sylhet sends more students to the UK than any other division, and this office is built around that. UK admission, financial documents and the 28-day maintenance rule are what our counselors here handle every day.",
    team: [
      { name: "Counselor name", role: "Branch Manager", countries: "UK, Canada" },
      { name: "Counselor name", role: "Counselor", countries: "Europe, Australia" },
    ],
    strengths: [
      "UK applications are the daily work of this office",
      "Serving students since 2014",
      "Financial document review before you submit",
      "Family and dependant guidance where it applies",
    ],
    faqs: [
      { q: "Do you specialise in UK applications?", a: "Yes. Most of our Sylhet files are UK, so the counselors here know the CAS process and the 28-day maintenance rule in detail." },
      { q: "My sponsor lives abroad. Does that affect my application?", a: "It can. Funds from a sponsor outside Bangladesh need the right relationship evidence and the right account type. Bring the details to the first session and we will tell you what works." },
      { q: "Do you handle January intakes?", a: "Yes, January is a major intake for UK master's students and we run a full cycle for it." },
    ],
  },
];

export function getOffice(slug: string): Office | undefined {
  return offices.find((o) => o.slug === slug);
}
