import type { Country } from "../types";

export const netherlands: Country = {
  slug: "study-in-netherlands",
  name: "Netherlands",
  theName: "the Netherlands",
  flag: "🇳🇱",
  region: "europe",
  inHeader: false,
  blurb: "More English-taught degrees than anywhere else in Europe, and a one-year orientation visa.",
  intro:
    "The Netherlands teaches more degrees in English than any other non-English-speaking country. Research universities and universities of applied sciences both take Bangladeshi students. After graduating you get a one-year orientation permit, the zoekjaar, to find work with no employer sponsor needed.",

  whyCards: [
    { title: "English everywhere", body: "Hundreds of bachelor's and master's programs are taught fully in English, and daily life runs in English in the big cities." },
    { title: "The orientation year", body: "A one-year residence permit after graduation that lets you work any job while you look for a career role." },
    { title: "Two routes, one country", body: "Research universities for academic study, universities of applied sciences for practical programs with built-in placements." },
  ],

  education: [
    { label: "Universities", value: "13 research universities and around 36 universities of applied sciences", year: "2026", source: "Nuffic", verified: false },
    { label: "Degree types", value: "Bachelor (3–4 years), Master's (1–2 years), PhD" },
    { label: "Teaching language", value: "Dutch and English; most international programs are in English" },
    { label: "Intakes", value: "September (main) and February (limited)" },
    { label: "Part-time work rule", value: "16 hours per week during term, or full time in June, July and August, with a work permit held by the employer", year: "2026", source: "IND (Immigration and Naturalisation Service)", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Amsterdam" },
    { label: "Population", value: "About 18 million", year: "2026", source: "CBS Statistics Netherlands", verified: false },
    { label: "Currency", value: "Euro (EUR)" },
    { label: "Official language", value: "Dutch, with very widespread English" },
    { label: "Time difference with Bangladesh", value: "Amsterdam is 5 hours behind Dhaka, 4 in summer time" },
  ],
  weather: [
    { label: "Climate", value: "Mild, wet and windy. Rarely very cold or very hot." },
    { label: "Winter (Dec–Feb)", value: "1°C to 7°C", year: "2026", source: "KNMI", verified: false },
    { label: "Summer (Jun–Aug)", value: "14°C to 23°C", year: "2026", source: "KNMI", verified: false },
    { label: "What to pack", value: "A waterproof jacket and a bicycle lock. You will cycle." },
  ],

  popularSubjects: ["Business and International Management", "Computer Science and AI", "Logistics and Supply Chain", "Water and Environmental Engineering", "Agriculture and Food Technology", "Psychology", "Data Science"],
  universities: [
    { name: "Delft University of Technology", city: "Delft", ranking: "Top 50 worldwide, engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Amsterdam", city: "Amsterdam", ranking: "Top 60 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Wageningen University", city: "Wageningen", ranking: "World leader in agriculture and food science", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Eindhoven University of Technology", city: "Eindhoven", ranking: "Top 130 worldwide, strong industry links", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Hanze University of Applied Sciences", city: "Groningen", ranking: "Applied programs with placements" },
  ],
  costs: [
    { level: "Bachelor's degree (non-EU)", tuition: "EUR 8,000 – 15,000 per year" },
    { level: "Master's degree (non-EU)", tuition: "EUR 12,000 – 22,000 per year" },
    { level: "University of applied sciences", tuition: "EUR 7,500 – 12,000 per year", note: "Usually cheaper than research universities" },
  ],
  livingCost: { label: "Living cost", value: "EUR 900 – 1,300 per month; Amsterdam is the most expensive", year: "2026", source: "Nuffic and IND requirement", verified: false },
  currency: { code: "EUR", name: "Euro" },

  visaName: "MVV entry visa and residence permit for study",
  visaSteps: [
    { title: "1. Apply to the institution", body: "Apply through Studielink or directly. Non-EU deadlines are often 1 April or 1 May for September." },
    { title: "2. Institution applies for your permit", body: "Dutch institutions act as your sponsor and apply to the IND for both the MVV and the residence permit." },
    { title: "3. Show the required funds", body: "Transfer living costs for the year to the institution or show them in your own account." },
    { title: "4. Collect the MVV in Dhaka", body: "Once approved, collect the entry visa sticker from the embassy handling Bangladesh." },
    { title: "5. Collect your residence card after arrival", body: "Pick up the card from the IND desk and register with the municipality." },
  ],
  visaDocuments: ["Valid passport", "Admission letter from a recognised sponsor institution", "Evidence of funds for one year of living costs", "Proof of tuition payment", "Academic transcripts and certificates", "IELTS or accepted English test result", "Birth certificate, legalised where required", "Tuberculosis test undertaking"],
  proofOfFunds: { label: "Proof of funds", value: "Living costs for twelve months at the rate set annually by the IND, plus tuition", year: "2026", source: "IND", verified: false },
  processingTime: { label: "Processing time", value: "Typically 2 to 8 weeks once the institution submits, as they apply on your behalf", year: "2026", source: "IND", verified: false },

  intakes: [
    { name: "September", months: "September", applyBy: "Apply by 1 April or 1 May", note: "The main intake with full program choice." },
    { name: "February", months: "February", applyBy: "Apply by October", note: "A limited set of programs." },
  ],
  englishRequirement: "IELTS 6.0 to 6.5 for bachelor's and 6.5 to 7.0 for master's, depending on the program.",

  scholarships: [
    { name: "Orange Knowledge and NL Scholarship", who: "Non-EU applicants, including Bangladeshi students", body: "Government-backed awards of around EUR 5,000 for a first year of study at participating institutions." },
    { name: "Holland Scholarship", who: "First-year bachelor's and master's students", body: "A one-off award of roughly EUR 5,000 towards the first year. Applications close early, often in February." },
    { name: "University excellence scholarships", who: "Outstanding applicants", body: "Partial to full tuition awards from individual universities, each with its own deadline." },
  ],

  jobSectors: ["Logistics and port operations", "Information technology", "Agri-food technology", "Water management", "Finance and consulting", "Semiconductors"],
  partTimeWork: { label: "Part-time work", value: "16 hours per week during term or full time over the summer, with an employer-held work permit", year: "2026", source: "IND", verified: false },
  postStudyWork: { label: "Post-study work", value: "Orientation year (zoekjaar) residence permit for 12 months, with no employer sponsorship needed", year: "2026", source: "IND", verified: false },

  cities: [
    { name: "Amsterdam", body: "The biggest job market and the hardest place to find a room. Start your housing search months ahead." },
    { name: "Rotterdam", body: "Europe's largest port, with logistics, trade and architecture work. Rent is lower than Amsterdam." },
    { name: "Eindhoven", body: "The technology region, home to semiconductor and electronics employers." },
    { name: "Groningen", body: "A northern student city, cheaper and lively, with a big international intake." },
  ],
  studentLife: "Housing is the single biggest challenge, so apply for student accommodation the day you accept your offer. Everyone cycles. Student associations run introduction weeks that are worth attending. Halal food is widely available in Amsterdam, Rotterdam and The Hague.",

  faqs: [
    { q: "Do I need to speak Dutch?", a: "Not for study, and not for most daily life in the big cities. For long-term work outside international companies, Dutch helps a great deal." },
    { q: "What is the orientation year?", a: "A one-year residence permit after graduation that lets you take any job while you search for a career role, without an employer sponsoring you." },
    { q: "How hard is student housing?", a: "Hard, especially in Amsterdam and Utrecht. Apply through the university housing service as soon as you are admitted, and never pay a deposit to an unverified landlord." },
    { q: "What is the difference between a research university and a university of applied sciences?", a: "Research universities are academic and lead to master's and PhD study. Universities of applied sciences are practical, include work placements, and cost less." },
    { q: "When is the application deadline?", a: "For September entry, most non-EU deadlines fall on 1 April or 1 May, and some competitive programs close in January." },
  ],
  hubFacts: ["Most English-taught degrees in Europe", "Tuition EUR 8,000–22,000/year", "September intake, 1 April–1 May deadline", "16 hours of work a week in term", "1-year orientation permit"],
};
