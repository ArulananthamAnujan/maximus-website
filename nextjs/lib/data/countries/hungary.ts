import type { Country } from "../types";

export const hungary: Country = {
  slug: "study-in-hungary",
  name: "Hungary",
  flag: "🇭🇺",
  region: "europe",
  inHeader: false,
  blurb: "Affordable EU degrees, a large state scholarship scheme, and medicine taught in English.",
  intro:
    "Hungary is best known to Bangladeshi students for two things: the Stipendium Hungaricum scholarship, which covers tuition and pays a monthly allowance, and medical degrees taught in English. Tuition for self-funded students is modest and Budapest is cheap by EU standards.",

  whyCards: [
    { title: "Stipendium Hungaricum", body: "A state scholarship that covers tuition, pays a monthly stipend and contributes to accommodation. Bangladesh is a partner country." },
    { title: "Medicine in English", body: "Hungarian medical universities have taught international students in English for decades, and the degrees are recognised across the EU." },
    { title: "Low cost of living", body: "Budapest costs far less than Vienna or Berlin while sitting two hours from both." },
  ],

  education: [
    { label: "Universities", value: "Around 60 higher education institutions", year: "2026", source: "Tempus Public Foundation", verified: false },
    { label: "Degree types", value: "Bachelor (3–4 years), Master's (2 years), one-tier Medicine (6 years), PhD" },
    { label: "Teaching language", value: "Hungarian, with many English-taught programs" },
    { label: "Intakes", value: "September (main) and February (limited)" },
    { label: "Part-time work rule", value: "Up to 30 hours per week during term for permit holders", year: "2026", source: "National Directorate-General for Aliens Policing", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Budapest" },
    { label: "Population", value: "About 9.5 million", year: "2026", source: "Hungarian Central Statistical Office", verified: false },
    { label: "Currency", value: "Hungarian Forint (HUF)" },
    { label: "Official language", value: "Hungarian" },
    { label: "Time difference with Bangladesh", value: "Budapest is 5 hours behind Dhaka, 4 in summer time" },
  ],
  weather: [
    { label: "Climate", value: "Continental. Cold winters, hot dry summers." },
    { label: "Winter (Dec–Feb)", value: "−2°C to 5°C", year: "2026", source: "Hungarian Meteorological Service", verified: false },
    { label: "Summer (Jun–Aug)", value: "18°C to 30°C", year: "2026", source: "Hungarian Meteorological Service", verified: false },
    { label: "What to pack", value: "A winter coat, and light clothing for a genuinely hot summer." },
  ],

  popularSubjects: ["Medicine and Dentistry", "Pharmacy", "Computer Science", "Business and Economics", "Civil Engineering", "Agricultural Science", "International Relations"],
  universities: [
    { name: "Eötvös Loránd University (ELTE)", city: "Budapest", ranking: "Top 650 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Szeged", city: "Szeged", ranking: "Medicine and science strengths", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Semmelweis University", city: "Budapest", ranking: "Medical university with long-running English programs" },
    { name: "Budapest University of Technology and Economics", city: "Budapest", ranking: "Engineering and IT" },
    { name: "University of Debrecen", city: "Debrecen", ranking: "Large international intake across medicine and engineering" },
  ],
  costs: [
    { level: "Bachelor's degree", tuition: "EUR 3,000 – 6,500 per year" },
    { level: "Master's degree", tuition: "EUR 4,000 – 8,000 per year" },
    { level: "Medicine (English program)", tuition: "EUR 14,000 – 19,000 per year" },
  ],
  livingCost: { label: "Living cost", value: "EUR 500 – 750 per month in Budapest, less in Debrecen and Szeged", year: "2026", source: "Study in Hungary estimates", verified: false },
  currency: { code: "HUF", name: "Hungarian Forint" },

  visaName: "Residence permit for study purposes",
  visaSteps: [
    { title: "1. Apply to the university or for Stipendium Hungaricum", body: "The scholarship route runs through Tempus Public Foundation with a January deadline. Self-funded applications go directly to the university." },
    { title: "2. Accept the offer and pay the deposit", body: "Self-funded students pay a first instalment before the acceptance letter is issued." },
    { title: "3. Prepare documents and insurance", body: "Health insurance valid in Hungary and proof of accommodation are both required." },
    { title: "4. Apply at the embassy handling Bangladesh", body: "Submit the residence permit application with originals and biometrics." },
    { title: "5. Collect the permit after arrival", body: "Register your address and collect the residence card in Hungary." },
  ],
  visaDocuments: ["Valid passport", "Letter of acceptance or scholarship award letter", "Proof of tuition payment or scholarship", "Bank statement covering living costs", "Health insurance valid in Hungary", "Accommodation confirmation", "Academic transcripts and certificates, legalised", "IELTS or accepted English test result"],
  proofOfFunds: { label: "Proof of funds", value: "Sufficient funds for living costs for the period of study, at the rate set by the immigration authority", year: "2026", source: "National Directorate-General for Aliens Policing", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 8 weeks", year: "2026", source: "Hungarian embassy handling Bangladesh", verified: false },

  intakes: [
    { name: "Autumn", months: "September", applyBy: "Apply by May–June; Stipendium Hungaricum closes in January", note: "The main intake." },
    { name: "Spring", months: "February", applyBy: "Apply by November", note: "Limited program choice." },
  ],
  englishRequirement: "IELTS 5.5 to 6.5 depending on the program. Medical programs also require an entrance examination in biology and chemistry.",

  scholarships: [
    { name: "Stipendium Hungaricum", who: "Bangladeshi applicants at bachelor's, master's and PhD level", body: "Full tuition, a monthly stipend, accommodation contribution and medical insurance. The application window usually closes in mid-January." },
    { name: "University partial scholarships", who: "Self-funded applicants with good grades", body: "Tuition reductions offered directly by universities, typically 10 to 30 percent." },
  ],

  jobSectors: ["Automotive manufacturing", "Information technology and shared services", "Pharmaceuticals", "Healthcare", "Tourism", "Logistics"],
  partTimeWork: { label: "Part-time work", value: "Up to 30 hours per week during term for residence permit holders", year: "2026", source: "National Directorate-General for Aliens Policing", verified: false },
  postStudyWork: { label: "Post-study work", value: "Residence permit for job seeking of up to 9 months after graduation", year: "2026", source: "National Directorate-General for Aliens Policing", verified: false },

  cities: [
    { name: "Budapest", body: "The capital, with most universities, most jobs and the most international community." },
    { name: "Debrecen", body: "A university city with large medical and engineering intakes and much lower rent." },
    { name: "Szeged", body: "A southern student city known for medicine and science." },
    { name: "Pécs", body: "Small and historic, with an established medical school teaching in English." },
  ],
  studentLife: "University dormitories are inexpensive and most scholarship students use them. Budapest has a visible international student community and halal food is available. Hungarian is difficult, but daily life in student areas runs in English.",

  faqs: [
    { q: "What is Stipendium Hungaricum and can Bangladeshi students apply?", a: "It is a Hungarian government scholarship covering tuition, a monthly stipend, accommodation contribution and insurance. Bangladesh is a partner country, and applications usually close in mid-January." },
    { q: "Is a Hungarian medical degree recognised?", a: "Hungarian medical degrees are recognised across the EU and widely elsewhere. If you intend to practise in a specific country, check that country's licensing requirement before you enrol." },
    { q: "Is there an entrance exam for medicine?", a: "Yes, usually a written or online test in biology and chemistry, sometimes with an interview. Prepare for it several months ahead." },
    { q: "How much does a year cost if I am self-funded?", a: "For most non-medical programs, tuition of EUR 3,000 to 6,500 plus roughly EUR 6,000 to 9,000 of living costs." },
    { q: "Can I work while studying?", a: "Yes, up to 30 hours a week during term once you hold your residence permit." },
  ],
  hubFacts: ["Stipendium Hungaricum covers tuition plus stipend", "Tuition EUR 3,000–8,000/year", "Medicine in English", "Living cost EUR 500–750/month", "9-month job search permit"],
};
