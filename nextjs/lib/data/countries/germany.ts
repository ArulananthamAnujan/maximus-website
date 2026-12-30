import type { Country } from "../types";

export const germany: Country = {
  slug: "study-in-germany",
  name: "Germany",
  flag: "🇩🇪",
  region: "europe",
  inHeader: false,
  blurb: "No tuition at public universities, an 18-month job-seeking visa, and Europe's biggest economy.",
  intro:
    "Public universities in Germany charge no tuition, including for Bangladeshi students. You pay a semester contribution of a few hundred euros and your living costs. The catch is the blocked account, which you must fund in full before the visa, and the competition for English-taught places.",

  whyCards: [
    { title: "No tuition at public universities", body: "Most public universities charge no tuition fee at all. You pay a semester contribution that also covers your public transport pass." },
    { title: "18 months to find a job", body: "After graduating you get an 18-month residence permit to look for work, which converts to a work permit or EU Blue Card once you are hired." },
    { title: "Engineering that hires", body: "German industry recruits engineering and IT graduates directly from campus, and a working knowledge of German opens far more doors." },
  ],

  education: [
    { label: "Universities", value: "Around 400 institutions, including Universities of Applied Sciences", year: "2026", source: "DAAD", verified: false },
    { label: "Degree types", value: "Bachelor (3 years), Master's (2 years), PhD, plus Studienkolleg preparation" },
    { label: "Teaching language", value: "German, with a growing number of English-taught master's programs" },
    { label: "Intakes", value: "Winter (October) and Summer (April)" },
    { label: "Part-time work rule", value: "120 full days or 240 half days per year", year: "2026", source: "German Federal Foreign Office", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Berlin" },
    { label: "Population", value: "About 84 million", year: "2026", source: "Destatis", verified: false },
    { label: "Currency", value: "Euro (EUR)" },
    { label: "Official language", value: "German" },
    { label: "Time difference with Bangladesh", value: "Berlin is 5 hours behind Dhaka, 4 in summer time" },
  ],
  weather: [
    { label: "Climate", value: "Four seasons, cold but not extreme in most of the country." },
    { label: "Winter (Dec–Feb)", value: "−2°C to 5°C", year: "2026", source: "Deutscher Wetterdienst", verified: false },
    { label: "Summer (Jun–Aug)", value: "15°C to 26°C", year: "2026", source: "Deutscher Wetterdienst", verified: false },
    { label: "What to pack", value: "A warm coat and waterproof shoes. Winters are grey more than they are severe." },
  ],

  popularSubjects: ["Mechanical Engineering", "Computer Science", "Electrical Engineering", "Automotive Engineering", "Data Science", "Renewable Energy", "Business Administration", "Architecture"],
  universities: [
    { name: "Technical University of Munich", city: "Munich", ranking: "Top 30 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "RWTH Aachen University", city: "Aachen", ranking: "Top 100 worldwide, engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Technical University of Berlin", city: "Berlin", ranking: "Top 150 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Stuttgart", city: "Stuttgart", ranking: "Strong automotive and mechanical engineering" },
    { name: "Hochschule Rhein-Waal", city: "Kleve", ranking: "University of Applied Sciences with English-taught bachelor's programs" },
  ],
  costs: [
    { level: "Public university (Bachelor or Master's)", tuition: "No tuition fee; semester contribution of EUR 150 – 400 per semester", note: "Baden-Württemberg charges non-EU students a fee, so check the state" },
    { level: "Private university", tuition: "EUR 10,000 – 20,000 per year" },
    { level: "Studienkolleg (preparation year)", tuition: "Free at public Studienkollegs; EUR 5,000 – 12,000 at private ones" },
  ],
  livingCost: { label: "Living cost", value: "EUR 850 – 1,100 per month; Munich is the most expensive city", year: "2026", source: "DAAD and Studentenwerk estimates", verified: false },
  currency: { code: "EUR", name: "Euro" },

  visaName: "German National Visa for study (type D)",
  visaSteps: [
    { title: "1. Get admission", body: "Apply through uni-assist or directly to the university. Deadlines are strict and early: 15 July for winter, 15 January for summer at many universities." },
    { title: "2. Open a blocked account", body: "Deposit the full year's living costs into a blocked account with an approved provider. You withdraw it in monthly instalments after arrival." },
    { title: "3. Take out health insurance", body: "Public student health insurance is required and costs around EUR 120 a month." },
    { title: "4. Book the embassy appointment early", body: "Appointment slots at the German Embassy in Dhaka fill months ahead. Book as soon as you have admission." },
    { title: "5. Attend the interview", body: "Bring originals. Expect questions about your course choice and your plans after graduation." },
  ],
  visaDocuments: ["Valid passport", "University admission letter", "Blocked account confirmation", "Health insurance confirmation", "Academic transcripts and certificates, with APS certificate", "IELTS or TestDaF / DSH result as required by the program", "Motivation letter and CV", "Visa application forms and biometric photographs"],
  proofOfFunds: { label: "Proof of funds", value: "A blocked account covering one year of living costs, set annually by the Federal Foreign Office", year: "2026", source: "German Federal Foreign Office", verified: false },
  processingTime: { label: "Processing time", value: "Typically 6 to 12 weeks after the embassy appointment, excluding the wait for the appointment itself", year: "2026", source: "German Embassy Dhaka", verified: false },

  intakes: [
    { name: "Winter", months: "October", applyBy: "Apply by 15 July, often earlier", note: "The main intake with the most program choice." },
    { name: "Summer", months: "April", applyBy: "Apply by 15 January", note: "Fewer programs accept summer entry." },
  ],
  englishRequirement: "IELTS 6.0 to 6.5 for English-taught programs. German-taught programs need TestDaF 4 or DSH-2.",
  noIeltsOption: "A few universities accept a Medium of Instruction letter, but most require a test. Plan on IELTS.",

  scholarships: [
    { name: "DAAD Scholarships", who: "Master's and PhD applicants, often with work experience", body: "Covers a monthly stipend, travel and insurance. Application windows are fixed and early." },
    { name: "Deutschlandstipendium", who: "High-performing students already enrolled", body: "EUR 300 a month, half funded by private sponsors, awarded by the university." },
    { name: "Erasmus+ joint programs", who: "Master's applicants in partnered programs", body: "Full funding for joint degrees across several European universities." },
  ],

  jobSectors: ["Automotive and mechanical engineering", "Information technology", "Renewable energy", "Healthcare", "Logistics", "Finance"],
  partTimeWork: { label: "Part-time work", value: "120 full days or 240 half days per year", year: "2026", source: "German Federal Foreign Office", verified: false },
  postStudyWork: { label: "Post-study work", value: "18-month residence permit to seek work after graduation", year: "2026", source: "German Federal Foreign Office", verified: false },

  cities: [
    { name: "Berlin", body: "The biggest student city, with start-ups and the widest English-speaking job market." },
    { name: "Munich", body: "Highest salaries and highest rent. Automotive and engineering employers cluster here." },
    { name: "Aachen", body: "A small engineering town built around RWTH, with low rent and a big international intake." },
    { name: "Hamburg", body: "Port city with logistics, aviation and media work." },
  ],
  studentLife: "Student unions (Studentenwerk) run cheap canteens and subsidised halls, though halls fill fast so apply the day you are admitted. Learn basic German even for an English-taught course; it decides whether you get a part-time job. Halal shops are easy to find in Berlin, Hamburg and the Ruhr area.",

  faqs: [
    { q: "Is studying in Germany really free?", a: "Public universities charge no tuition fee in most states, but you pay a semester contribution of roughly EUR 150 to 400 and all of your living costs. Baden-Württemberg charges non-EU students a tuition fee, so check the state." },
    { q: "What is a blocked account and how much goes in it?", a: "A German bank account you fund before the visa and draw from monthly after arrival. The amount covers one year of living costs and is set annually, so confirm the current figure before transferring." },
    { q: "Do I need German to study there?", a: "Not for an English-taught master's, but you need it for part-time work, internships and most graduate jobs. Start before you fly." },
    { q: "What is the APS certificate?", a: "A verification of your academic documents required for applicants from certain countries. Allow extra weeks for it in your timeline." },
    { q: "How early should I book the embassy appointment?", a: "Immediately after admission. Slots at the German Embassy in Dhaka are often booked out for months, and this is the most common reason students miss the intake." },
    { q: "Can I stay after I graduate?", a: "Yes, you get an 18-month residence permit to look for work. Once hired you move to a work permit or an EU Blue Card." },
  ],
  hubFacts: ["No tuition at public universities", "Living cost EUR 850–1,100/month", "October and April intakes", "Blocked account required", "18-month job-seeking permit"],
};
