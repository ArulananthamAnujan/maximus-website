import type { Country } from "../types";

export const romania: Country = {
  slug: "study-in-romania",
  name: "Romania",
  flag: "🇷🇴",
  region: "europe",
  inHeader: false,
  blurb: "The lowest tuition in the EU, English-taught medicine and engineering, and Schengen access.",
  intro:
    "Romania has the lowest combined tuition and living costs of any EU destination on this site. Medicine, dentistry and engineering are taught in English at long-established universities. Processing is straightforward, and the letter of acceptance from the ministry is the step that takes the longest.",

  whyCards: [
    { title: "The cheapest route into the EU", body: "Tuition from around EUR 2,000 a year for most programs, with living costs to match." },
    { title: "Medicine and dentistry in English", body: "Romanian medical universities have taught in English for decades and their degrees are recognised across the EU." },
    { title: "Schengen access", body: "Romania joined the Schengen area, so your residence permit lets you travel within the zone." },
  ],

  education: [
    { label: "Universities", value: "Around 90 accredited higher education institutions", year: "2026", source: "Romanian Ministry of Education", verified: false },
    { label: "Degree types", value: "Bachelor (3–4 years), Master's (2 years), one-tier Medicine (6 years), PhD" },
    { label: "Teaching language", value: "Romanian, with English and French programs at many universities" },
    { label: "Intakes", value: "October (main) and February (limited)" },
    { label: "Part-time work rule", value: "Up to 4 hours per day for student permit holders", year: "2026", source: "Romanian General Inspectorate for Immigration", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Bucharest" },
    { label: "Population", value: "About 19 million", year: "2026", source: "Romanian National Institute of Statistics", verified: false },
    { label: "Currency", value: "Romanian Leu (RON)" },
    { label: "Official language", value: "Romanian" },
    { label: "Time difference with Bangladesh", value: "Bucharest is 4 hours behind Dhaka, 3 in summer time" },
  ],
  weather: [
    { label: "Climate", value: "Continental. Cold snowy winters and hot summers." },
    { label: "Winter (Dec–Feb)", value: "−4°C to 4°C", year: "2026", source: "Romanian National Meteorological Administration", verified: false },
    { label: "Summer (Jun–Aug)", value: "18°C to 31°C", year: "2026", source: "Romanian National Meteorological Administration", verified: false },
    { label: "What to pack", value: "Winter boots and a heavy coat. Bucharest summers are hot." },
  ],

  popularSubjects: ["Medicine and Dentistry", "Pharmacy", "Computer Science and IT", "Civil Engineering", "Business Administration", "Veterinary Medicine", "Automotive Engineering"],
  universities: [
    { name: "University of Bucharest", city: "Bucharest", ranking: "Leading comprehensive university", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Babeș-Bolyai University", city: "Cluj-Napoca", ranking: "Largest university in Romania", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Carol Davila University of Medicine and Pharmacy", city: "Bucharest", ranking: "Medicine and pharmacy in English" },
    { name: "Politehnica University of Bucharest", city: "Bucharest", ranking: "Engineering and IT" },
    { name: "Iuliu Hațieganu University of Medicine and Pharmacy", city: "Cluj-Napoca", ranking: "Long-running English medical program" },
  ],
  costs: [
    { level: "Bachelor's degree", tuition: "EUR 2,000 – 4,000 per year" },
    { level: "Master's degree", tuition: "EUR 2,500 – 5,000 per year" },
    { level: "Medicine and Dentistry (English)", tuition: "EUR 5,000 – 9,000 per year" },
  ],
  livingCost: { label: "Living cost", value: "EUR 400 – 650 per month", year: "2026", source: "Study in Romania estimates", verified: false },
  currency: { code: "RON", name: "Romanian Leu" },

  visaName: "Long-stay student visa (D/SD)",
  visaSteps: [
    { title: "1. Apply to the university", body: "Submit documents for the ministry Letter of Acceptance. This is the longest step and can take two to three months." },
    { title: "2. Receive the Letter of Acceptance", body: "Issued by the Ministry of Education, not the university alone. You cannot apply for the visa without it." },
    { title: "3. Pay the first year or first instalment", body: "Payment receipts are part of the visa file." },
    { title: "4. Apply at the Romanian embassy handling Bangladesh", body: "Submit the long-stay visa application with legalised documents." },
    { title: "5. Apply for the residence permit after arrival", body: "Register with the immigration office within the required period." },
  ],
  visaDocuments: ["Valid passport", "Letter of Acceptance from the Ministry of Education", "Proof of tuition payment", "Bank statement covering living costs", "Medical insurance valid in Romania", "Academic transcripts and certificates, apostilled or legalised", "Police clearance certificate", "Accommodation confirmation", "Passport photographs"],
  proofOfFunds: { label: "Proof of funds", value: "Living costs for the stay at the minimum monthly level set by the immigration authority", year: "2026", source: "Romanian General Inspectorate for Immigration", verified: false },
  processingTime: { label: "Processing time", value: "Letter of Acceptance 6 to 12 weeks, then visa typically 2 to 4 weeks", year: "2026", source: "Romanian Ministry of Education and embassy handling Bangladesh", verified: false },

  intakes: [
    { name: "Autumn", months: "October", applyBy: "Apply by April–June", note: "Start early; the Letter of Acceptance takes months." },
    { name: "Spring", months: "February", applyBy: "Apply by October", note: "Limited program choice." },
  ],
  englishRequirement: "IELTS 5.5 to 6.0 for most programs, or an English language certificate accepted by the university. Medical programs usually add an interview or entrance test.",
  noIeltsOption: "Several universities accept a Medium of Instruction certificate or run their own language assessment.",

  scholarships: [
    { name: "Romanian Government Scholarships", who: "Non-EU applicants through the Ministry of Foreign Affairs", body: "Covers tuition, accommodation and a monthly allowance. Applications run through a fixed annual cycle, usually closing in March." },
    { name: "University tuition reductions", who: "Students with strong academic records", body: "Partial reductions offered directly by universities." },
  ],

  jobSectors: ["Information technology and outsourcing", "Automotive manufacturing", "Healthcare", "Construction", "Agriculture", "Logistics"],
  partTimeWork: { label: "Part-time work", value: "Up to 4 hours per day for student residence permit holders", year: "2026", source: "Romanian General Inspectorate for Immigration", verified: false },
  postStudyWork: { label: "Post-study work", value: "Graduates may extend their stay to seek work; terms are set by the immigration authority", year: "2026", source: "Romanian General Inspectorate for Immigration", verified: false },

  cities: [
    { name: "Bucharest", body: "The capital and the largest job market, with the widest program choice." },
    { name: "Cluj-Napoca", body: "The student city of Romania, with a strong IT sector and a lively international community." },
    { name: "Timișoara", body: "Western Romania, close to Hungary and Serbia, with engineering and IT employers." },
    { name: "Iași", body: "A historic university city in the east, with low living costs and medical programs." },
  ],
  studentLife: "Dormitories are cheap and most international students start there. Cluj and Bucharest have the largest international communities. Romanian is not required for English-taught programs but helps in daily life and part-time work.",

  faqs: [
    { q: "Why does the Romanian process take so long?", a: "The Letter of Acceptance is issued by the Ministry of Education, not the university alone, and that step commonly takes six to twelve weeks. Start your application in the first half of the year for an October start." },
    { q: "Is a Romanian medical degree recognised?", a: "Romanian medical degrees are recognised across the EU. If you plan to practise in a particular country, confirm that country's licensing route before enrolling." },
    { q: "How cheap is it really?", a: "For most non-medical programs, tuition of EUR 2,000 to 4,000 plus living costs of around EUR 5,000 to 7,000 a year. It is the lowest total of any EU destination we work with." },
    { q: "Can I travel in Europe on my permit?", a: "Yes. Romania is part of the Schengen area, so your residence permit allows short stays elsewhere in the zone." },
    { q: "Do I need IELTS?", a: "Usually 5.5 to 6.0, though several universities accept a Medium of Instruction letter or their own assessment." },
  ],
  hubFacts: ["Tuition from EUR 2,000/year", "Living cost EUR 400–650/month", "Medicine and dentistry in English", "October intake, apply by April–June", "Schengen access"],
};
