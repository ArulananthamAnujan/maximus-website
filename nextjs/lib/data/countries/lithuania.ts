import type { Country } from "../types";

export const lithuania: Country = {
  slug: "study-in-lithuania",
  name: "Lithuania",
  flag: "🇱🇹",
  region: "europe",
  inHeader: false,
  blurb: "Low tuition and low living costs inside the Schengen area, with English-taught degrees.",
  intro:
    "Lithuania is one of the cheapest ways into a European degree. Tuition runs well below Western Europe, living costs are modest, and programs in IT, business and engineering are taught in English. You get Schengen access and a one-year job search permit after graduation.",

  whyCards: [
    { title: "Low cost, full EU degree", body: "Tuition and rent are a fraction of Western Europe, and the degree carries the same recognition across the EU." },
    { title: "English-taught and growing", body: "Universities in Vilnius and Kaunas run full English-taught degrees in IT, business and engineering." },
    { title: "A growing tech sector", body: "Vilnius has become a fintech and IT hub, and graduates find work locally as well as elsewhere in the EU." },
  ],

  education: [
    { label: "Universities", value: "Around 20 universities and a number of colleges", year: "2026", source: "Study in Lithuania / Ministry of Education", verified: false },
    { label: "Degree types", value: "Bachelor (3–4 years), Master's (1.5–2 years), PhD" },
    { label: "Teaching language", value: "Lithuanian, with many English-taught programs" },
    { label: "Intakes", value: "September (main) and February (limited)" },
    { label: "Part-time work rule", value: "Up to 20 hours per week during term", year: "2026", source: "Migration Department of Lithuania", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Vilnius" },
    { label: "Population", value: "About 2.9 million", year: "2026", source: "Statistics Lithuania", verified: false },
    { label: "Currency", value: "Euro (EUR)" },
    { label: "Official language", value: "Lithuanian" },
    { label: "Time difference with Bangladesh", value: "Vilnius is 4 hours behind Dhaka, 3 in summer time" },
  ],
  weather: [
    { label: "Climate", value: "Cold winters, warm summers, four clear seasons." },
    { label: "Winter (Dec–Feb)", value: "−6°C to 1°C", year: "2026", source: "Lithuanian Hydrometeorological Service", verified: false },
    { label: "Summer (Jun–Aug)", value: "15°C to 25°C", year: "2026", source: "Lithuanian Hydrometeorological Service", verified: false },
    { label: "What to pack", value: "A warm coat and boots for the winter months." },
  ],

  popularSubjects: ["Information Technology", "Business and Management", "Aviation and Aeronautics", "Mechanical Engineering", "Finance", "Logistics", "Medicine"],
  universities: [
    { name: "Vilnius University", city: "Vilnius", ranking: "Top 450 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Kaunas University of Technology", city: "Kaunas", ranking: "Top 600 worldwide, engineering and IT", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Vilnius Gediminas Technical University", city: "Vilnius", ranking: "Engineering, aviation and construction" },
    { name: "Vytautas Magnus University", city: "Kaunas", ranking: "Broad English-taught program range" },
    { name: "Lithuanian University of Health Sciences", city: "Kaunas", ranking: "Medicine and dentistry in English" },
  ],
  costs: [
    { level: "Bachelor's degree", tuition: "EUR 2,500 – 6,000 per year" },
    { level: "Master's degree", tuition: "EUR 3,000 – 7,000 per year" },
    { level: "Medicine", tuition: "EUR 11,000 – 15,000 per year" },
  ],
  livingCost: { label: "Living cost", value: "EUR 450 – 700 per month", year: "2026", source: "Study in Lithuania estimates", verified: false },
  currency: { code: "EUR", name: "Euro" },

  visaName: "National visa (D) and temporary residence permit",
  visaSteps: [
    { title: "1. Apply to the university", body: "Apply directly or through the national portal. Non-EU deadlines are often in May or June for September." },
    { title: "2. Pay the first year tuition", body: "Most universities require the full first-year fee before issuing documents for the visa." },
    { title: "3. Get the mediation letter", body: "The university submits a mediation letter to the Migration Department confirming your enrolment." },
    { title: "4. Apply at the embassy handling Bangladesh", body: "Submit the national visa application with funds evidence and insurance." },
    { title: "5. Apply for the residence permit after arrival", body: "Convert the entry visa into a temporary residence permit within the required period." },
  ],
  visaDocuments: ["Valid passport", "Admission and mediation letter", "Proof of tuition payment", "Bank statement covering living costs", "Health insurance valid in Lithuania", "Academic transcripts and certificates, legalised", "IELTS or accepted English test result", "Accommodation confirmation"],
  proofOfFunds: { label: "Proof of funds", value: "Living costs for the period of study at the rate set by the Migration Department", year: "2026", source: "Migration Department of Lithuania", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 8 weeks for the national visa", year: "2026", source: "Migration Department of Lithuania", verified: false },

  intakes: [
    { name: "Autumn", months: "September", applyBy: "Apply by May–June", note: "The main intake." },
    { name: "Spring", months: "February", applyBy: "Apply by November", note: "A smaller set of programs." },
  ],
  englishRequirement: "IELTS 5.5 to 6.0 for bachelor's and 6.0 to 6.5 for master's, depending on the program.",
  noIeltsOption: "Some universities accept an online English interview or a Medium of Instruction letter. Confirm in writing before relying on it.",

  scholarships: [
    { name: "State scholarships for non-EU students", who: "Applicants under bilateral agreements", body: "Lithuanian government awards covering tuition and a monthly stipend. Numbers are limited and deadlines are early." },
    { name: "University merit awards", who: "Students with strong academic records", body: "Partial tuition reductions, typically 10 to 50 percent, from individual universities." },
  ],

  jobSectors: ["Information technology and fintech", "Shared service centres", "Logistics", "Engineering and manufacturing", "Aviation maintenance", "Healthcare"],
  partTimeWork: { label: "Part-time work", value: "Up to 20 hours per week during term", year: "2026", source: "Migration Department of Lithuania", verified: false },
  postStudyWork: { label: "Post-study work", value: "Job search residence permit of up to 12 months after graduation", year: "2026", source: "Migration Department of Lithuania", verified: false },

  cities: [
    { name: "Vilnius", body: "The capital and the centre of the fintech and IT sector. Rent is the highest in the country but still low by EU standards." },
    { name: "Kaunas", body: "A technology and engineering city with a large student population and cheaper housing." },
    { name: "Klaipėda", body: "The port city, with logistics, shipping and marine engineering." },
    { name: "Šiauliai", body: "Small, inexpensive, and home to aviation maintenance training." },
  ],
  studentLife: "Dormitories are cheap and most international students use them in the first year. The South Asian community is small but growing, and universities run international student societies. Winter is cold and dark, so budget for heating.",

  faqs: [
    { q: "Is a Lithuanian degree recognised across Europe?", a: "Yes. Lithuania is in the EU and the European Higher Education Area, so degrees are recognised across the bloc under the same framework as any other member state." },
    { q: "How much does a year really cost?", a: "For most programs, tuition of EUR 3,000 to 6,000 plus living costs of around EUR 6,000 a year. That total is well below Western Europe." },
    { q: "Can I travel in the Schengen area?", a: "Yes, your residence permit lets you travel within the Schengen zone for short stays, subject to the standard limits." },
    { q: "Do I need IELTS?", a: "Usually yes, 5.5 to 6.5 depending on the program, though some universities accept an online interview or a Medium of Instruction letter." },
    { q: "Can I stay and work after graduating?", a: "You can apply for a job search permit for up to twelve months, and convert it once you are employed." },
  ],
  hubFacts: ["Tuition EUR 2,500–7,000/year", "Living cost EUR 450–700/month", "September and February intakes", "20 hours of work a week", "12-month job search permit"],
};
