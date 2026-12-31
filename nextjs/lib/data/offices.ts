import type { Office } from "./types";

/**
 * The real Maximus offices, taken from the addresses published on
 * maximuseducation.com.au/contact-us.
 *
 * The earlier version of this file invented four Bangladesh branches
 * (Banani, Dhanmondi, Chattogram, Sylhet). Only Banani exists; the head
 * office is Melbourne, and there are four more abroad.
 *
 * Addresses, phone numbers and emails below are the published ones. Opening
 * hours are NOT published anywhere on the old site — every row is marked
 * `hoursUnconfirmed` and carries a sensible local working week until someone
 * confirms the real ones. Team members are likewise not published; those
 * lists are empty rather than invented, and the page hides the section.
 */
export const offices: Office[] = [
  {
    slug: "melbourne",
    countryCode: "AU",
    country: "Australia",
    area: "Melbourne",
    name: "Maximus Education & Migration — Melbourne (Head Office)",
    address: "Level 5, Suite 515, 343 Little Collins Street",
    city: "Melbourne",
    postcode: "VIC 3000",
    phone: "+61 3 8560 1984",
    phone2: "+61 402 247 131",
    email: "info@maximuseducation.com.au",
    hours: "Monday to Friday, 9:00am – 5:30pm.",
    hoursUnconfirmed: true,
    mapQuery: "343 Little Collins Street, Melbourne VIC 3000, Australia",
    geo: { lat: -37.8156, lng: 144.9631 },
    intro:
      "Our head office sits in the centre of Melbourne. Australian admissions and all registered migration agent matters are handled here, and it is the office that signs off on files from every other country we work in.",
    team: [],
    strengths: [
      "Serving students since 2014",
      "3,100 visa successes",
      "Registered Migration Agent on site",
      "Migration services follow the MARA Code of Conduct",
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "No, you can come in during office hours. Booking a slot means a counselor is free the moment you arrive rather than you waiting." },
      { q: "Can you help with migration as well as study?", a: "Yes. Migration matters are handled by a registered migration agent from this office, under the MARA Code of Conduct." },
      { q: "Is the counseling free?", a: "Yes. Counseling, course selection and admission support cost you nothing. You pay universities and governments directly, never us." },
      { q: "I am outside Australia — can I still deal with this office?", a: "Yes. Files from every country we work in are reviewed here, and sessions can be held online if you cannot come in." },
    ],
  },
  {
    slug: "dhaka",
    countryCode: "BD",
    country: "Bangladesh",
    area: "Banani, Dhaka",
    name: "Maximus Education & Migration — Dhaka",
    address: "Ava Neer Concord, Level 4, Suite 4B, House 54, Block F, Road 11, Banani",
    city: "Dhaka",
    postcode: "1213",
    phone: "+880 1329 665 788",
    phone2: "+880 1328 981 333",
    email: "salleh@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am – 7:00pm. Closed Friday.",
    hoursUnconfirmed: true,
    mapQuery: "Ava Neer Concord, Road 11, Banani, Dhaka 1213, Bangladesh",
    geo: { lat: 23.7937, lng: 90.4066 },
    intro:
      "Our Dhaka office in Banani handles applications from Bangladeshi students for every destination we work with. Walk in or book a slot — a counselor sits with you, goes through your results, and tells you honestly what you can and cannot get.",
    team: [],
    strengths: [
      "Serving students since 2014",
      "3,100 visa successes",
      "Files reviewed by our Melbourne head office",
      "Australian migration matters handled by a registered agent",
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "No, you can walk in during office hours. Booking a slot means a counselor is free the moment you arrive, which saves waiting on a busy Saturday." },
      { q: "What should I bring to the first session?", a: "Your academic transcripts and certificates, your passport if you have one, and your IELTS or PTE result if you have sat it. If you have none of those yet, come anyway — the first session is about planning." },
      { q: "Is the counseling free?", a: "Yes. Counseling, course selection and admission support are free. You pay the university and the government fees directly, never to us." },
      { q: "Can my parents join the session?", a: "Yes, and we encourage it. Most of the financial questions are theirs, and it saves a second conversation at home." },
    ],
  },
  {
    slug: "colombo",
    countryCode: "LK",
    country: "Sri Lanka",
    area: "Colombo",
    name: "Maximus Education & Migration — Colombo",
    address: "Sharnell Building, 29/2 Visaka Road",
    city: "Colombo 4",
    postcode: "00400",
    phone: "+94 77 317 3392",
    email: "srilanka@maximuseducation.com.au",
    hours: "Monday to Saturday, 9:00am – 6:00pm.",
    hoursUnconfirmed: true,
    mapQuery: "Visaka Road, Colombo 4, Sri Lanka",
    geo: { lat: 6.8905, lng: 79.8565 },
    intro:
      "Our Colombo office handles applications from Sri Lankan students, with the same counseling and visa support as every other office. Files are reviewed with the Melbourne team before they go.",
    team: [],
    strengths: [
      "Serving students since 2014",
      "3,100 visa successes",
      "Files reviewed by our Melbourne head office",
      "Australian migration matters handled by a registered agent",
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "No, you can come in during office hours, though booking a slot means you are seen straight away." },
      { q: "Which destinations can you help me apply to?", a: "Every destination on this site. Your counselor will tell you in the first session which ones your results and budget realistically reach." },
      { q: "Is the counseling free?", a: "Yes. You pay universities and governments directly, never us." },
      { q: "Can we do the session online?", a: "Yes, if you are outside Colombo or cannot get in during the week." },
    ],
  },
  {
    slug: "shenyang",
    countryCode: "CN",
    country: "China",
    area: "Shenyang",
    name: "Maximus Education & Migration — Shenyang",
    address: "17/F, Fortune Plaza Tower A, 61 Beizhan Road, Shenhe District",
    city: "Shenyang",
    postcode: "110013",
    phone: "+86 150 4030 0911",
    email: "info@maximuseducation.com.au",
    hours: "Monday to Friday, 9:00am – 6:00pm.",
    hoursUnconfirmed: true,
    mapQuery: "Fortune Plaza Tower A, Beizhan Road, Shenhe District, Shenyang, China",
    geo: { lat: 41.8057, lng: 123.4315 },
    intro:
      "Our Shenyang office handles applications from students in northeast China, working with the Melbourne team on Australian admissions and visas.",
    team: [],
    strengths: [
      "Serving students since 2014",
      "3,100 visa successes",
      "Files reviewed by our Melbourne head office",
      "Australian migration matters handled by a registered agent",
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "Booking ahead is best, so a counselor who handles your destination is in the office when you arrive." },
      { q: "Which destinations can you help me apply to?", a: "Every destination on this site, with Australia and the UK the most common from this office." },
      { q: "Is the counseling free?", a: "Yes. You pay universities and governments directly, never us." },
      { q: "Can we do the session online?", a: "Yes. Sessions can be held online if you are not in Shenyang." },
    ],
  },
  {
    slug: "kuching",
    countryCode: "MY",
    country: "Malaysia",
    area: "Kuching",
    name: "Maximus Education & Migration — Kuching",
    address: "No 203, Lorong 12, Capital Garden, Jalan Penrissen",
    city: "Kuching",
    postcode: "93250",
    phone: "+60 19 816 1882",
    email: "info@maximuseducation.com.au",
    hours: "Monday to Friday, 9:00am – 6:00pm.",
    hoursUnconfirmed: true,
    mapQuery: "Jalan Penrissen, Kuching 93250, Sarawak, Malaysia",
    geo: { lat: 1.5008, lng: 110.3331 },
    intro:
      "Our Kuching office in Sarawak handles applications from Malaysian students, and advises students coming the other way — to Malaysian universities — on admission and the student pass.",
    team: [],
    strengths: [
      "Serving students since 2014",
      "3,100 visa successes",
      "Files reviewed by our Melbourne head office",
      "Australian migration matters handled by a registered agent",
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "No, but booking means a counselor is free when you arrive." },
      { q: "Can you help with Malaysian universities too?", a: "Yes. This office advises both ways — Malaysian students going abroad, and students coming to Malaysian campuses." },
      { q: "Is the counseling free?", a: "Yes. You pay universities and governments directly, never us." },
      { q: "Can we do the session online?", a: "Yes, which is usually easier if you are outside Kuching." },
    ],
  },
  {
    slug: "chaiyaphum",
    countryCode: "TH",
    country: "Thailand",
    area: "Chaiyaphum",
    name: "Maximus Education & Migration — Thailand",
    address: "68 Non Ya Nang, Nong Bua Rawe",
    city: "Chaiyaphum",
    postcode: "36250",
    phone: "+61 3 8560 1984",
    email: "thailand@maximuseducation.com.au",
    hours: "Monday to Friday, 9:00am – 6:00pm.",
    hoursUnconfirmed: true,
    mapQuery: "Nong Bua Rawe, Chaiyaphum 36250, Thailand",
    geo: { lat: 15.8056, lng: 101.8889 },
    intro:
      "Our Thailand office handles applications from Thai students. Its published contact number is the Melbourne line, so enquiries reach a counselor either way.",
    team: [],
    strengths: [
      "Serving students since 2014",
      "3,100 visa successes",
      "Files reviewed by our Melbourne head office",
      "Australian migration matters handled by a registered agent",
    ],
    faqs: [
      { q: "How do I reach this office?", a: "Email thailand@maximuseducation.com.au, or call the number listed — it reaches our Melbourne team, who will put you with the counselor who handles Thailand." },
      { q: "Which destinations can you help me apply to?", a: "Every destination on this site. Your counselor will tell you which ones your results and budget realistically reach." },
      { q: "Is the counseling free?", a: "Yes. You pay universities and governments directly, never us." },
      { q: "Can we do the session online?", a: "Yes, and for this office it is usually the quickest way to start." },
    ],
  },
];

export const getOffice = (slug: string): Office | undefined =>
  offices.find((o) => o.slug === slug);

/** The office in a visitor's own country, when there is one. */
export const officeForCountry = (code: string | null): Office | undefined =>
  code ? offices.find((o) => o.countryCode === code) : undefined;
