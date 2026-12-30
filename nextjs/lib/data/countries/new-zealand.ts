import type { Country } from "../types";

export const newZealand: Country = {
  slug: "study-in-new-zealand",
  name: "New Zealand",
  flag: "🇳🇿",
  region: "core",
  inHeader: true,
  blurb: "Small class sizes, a three-year post-study work visa, and open dependant work rights.",
  intro:
    "New Zealand takes fewer international students than Australia, so classes are smaller and attention is closer. All eight universities rank in the world's top 500. A master's can earn you a three-year post-study work visa, and partners of some students can work full time.",

  whyCards: [
    { title: "Three years of post-study work", body: "A Level 7 bachelor's or higher in an eligible field leads to a Post Study Work Visa of up to three years." },
    { title: "All eight universities rank well", body: "Every public university in New Zealand sits in the global top 500, so there is no weak option." },
    { title: "Partner and children benefits", body: "Partners of students in certain programs can apply for an open work visa, and school-age children can study at domestic fee rates." },
  ],

  education: [
    { label: "Universities and institutes", value: "8 universities plus Te Pūkenga institutes of technology", year: "2026", source: "Education New Zealand", verified: false },
    { label: "Degree types", value: "Certificate, Diploma, Bachelor, Postgraduate Diploma, Master's, PhD" },
    { label: "Teaching language", value: "English" },
    { label: "Intakes", value: "February and July, with some November starts" },
    { label: "Part-time work rule", value: "Up to 20 hours per week during term for eligible students", year: "2026", source: "Immigration New Zealand", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Wellington" },
    { label: "Population", value: "About 5.3 million", year: "2026", source: "Stats NZ", verified: false },
    { label: "Currency", value: "New Zealand Dollar (NZD)" },
    { label: "Official languages", value: "English, Māori and New Zealand Sign Language" },
    { label: "Time difference with Bangladesh", value: "Auckland is 7 hours ahead of Dhaka, 6 during daylight saving" },
  ],
  weather: [
    { label: "Climate", value: "Mild and maritime, with reversed seasons. Rarely extreme in either direction." },
    { label: "Winter (Jun–Aug)", value: "Auckland 8°C to 15°C; Dunedin colder", year: "2026", source: "MetService / NIWA", verified: false },
    { label: "Summer (Dec–Feb)", value: "16°C to 25°C", year: "2026", source: "MetService / NIWA", verified: false },
    { label: "What to pack", value: "Layers and a waterproof jacket. Houses are less heated than you expect." },
  ],

  popularSubjects: ["Information Technology", "Business and Management", "Engineering", "Agriculture and Food Science", "Nursing and Health", "Construction", "Hospitality", "Environmental Science"],
  universities: [
    { name: "University of Auckland", city: "Auckland", ranking: "Top 70 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Otago", city: "Dunedin", ranking: "Top 220 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Victoria University of Wellington", city: "Wellington", ranking: "Top 250 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Canterbury", city: "Christchurch", ranking: "Top 270 worldwide, strong engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Massey University", city: "Palmerston North", ranking: "Agriculture and aviation strengths" },
    { name: "Auckland University of Technology", city: "Auckland", ranking: "Applied and industry-linked programs" },
  ],
  costs: [
    { level: "Diploma (Level 5–6)", tuition: "NZD 18,000 – 24,000 per year" },
    { level: "Bachelor's degree", tuition: "NZD 25,000 – 38,000 per year" },
    { level: "Master's degree", tuition: "NZD 28,000 – 45,000 per year" },
    { level: "PhD", tuition: "NZD 7,000 – 9,000 per year", note: "International PhD students pay domestic fees" },
  ],
  livingCost: { label: "Living cost", value: "NZD 1,500 – 2,000 per month in Auckland; less in Dunedin and Palmerston North", year: "2026", source: "Immigration New Zealand funds requirement and university estimates", verified: false },
  currency: { code: "NZD", name: "New Zealand Dollar" },

  visaName: "Fee Paying Student Visa",
  visaSteps: [
    { title: "1. Get an Offer of Place", body: "Apply to an NZQA-approved provider and receive a formal Offer of Place." },
    { title: "2. Pay tuition and get the receipt", body: "Immigration New Zealand wants proof the fee has been paid or that it is held in a trust account." },
    { title: "3. Gather funds evidence", body: "Show living costs for each year of study, plus a return ticket or the funds to buy one." },
    { title: "4. Medical and police certificates", body: "A full medical is required for stays over 12 months, along with a police clearance certificate." },
    { title: "5. Apply online", body: "Submit through the Immigration New Zealand portal and respond quickly to any request for more information." },
  ],
  visaDocuments: ["Valid passport", "Offer of Place from an approved provider", "Tuition fee receipt or trust account confirmation", "Evidence of living funds for each year", "Academic transcripts and certificates", "IELTS or accepted English test result", "Medical and chest X-ray certificates", "Police clearance certificate", "Statement of purpose", "Evidence of accommodation arrangements"],
  proofOfFunds: { label: "Proof of funds", value: "Living costs for each year of study plus tuition, at the rate set by Immigration New Zealand", year: "2026", source: "Immigration New Zealand", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 10 weeks from Bangladesh", year: "2026", source: "Immigration New Zealand processing times", verified: false },

  intakes: [
    { name: "Semester 1", months: "February", applyBy: "Apply by September–November", note: "The main intake." },
    { name: "Semester 2", months: "July", applyBy: "Apply by March–April" },
    { name: "November", months: "November", applyBy: "Apply by July–August", note: "Offered mainly by institutes of technology." },
  ],
  englishRequirement: "IELTS 6.0 overall with no band under 5.5 for bachelor's programs, and 6.5 overall for master's. PTE Academic accepted.",

  scholarships: [
    { name: "New Zealand Excellence Awards", who: "Applicants to participating universities", body: "Partial tuition awards offered to students from selected countries, announced annually." },
    { name: "University international scholarships", who: "Strong academic applicants", body: "Fee reductions of NZD 5,000 to 15,000, usually assessed from your application." },
    { name: "Doctoral scholarships", who: "PhD applicants", body: "PhD students already pay domestic fees, and many receive a living stipend on top from their department." },
  ],

  jobSectors: ["Information technology", "Construction and infrastructure", "Healthcare", "Agriculture and horticulture", "Tourism and hospitality", "Engineering"],
  partTimeWork: { label: "Part-time work", value: "Up to 20 hours per week during term, full time in scheduled breaks, for eligible students", year: "2026", source: "Immigration New Zealand", verified: false },
  postStudyWork: { label: "Post-study work", value: "Post Study Work Visa of up to 3 years after an eligible Level 7 degree or higher", year: "2026", source: "Immigration New Zealand", verified: false },

  cities: [
    { name: "Auckland", body: "A third of the country lives here. Most jobs, highest rent, largest Bangladeshi community." },
    { name: "Wellington", body: "Government, tech and film. Compact, walkable and windy." },
    { name: "Christchurch", body: "Rebuilt and growing, with engineering and construction work for graduates." },
    { name: "Dunedin", body: "A true student town built around Otago, with the lowest living costs of the four." },
  ],
  studentLife: "New Zealand campuses are small enough that staff know your name. There is a Bangladeshi community in Auckland and Wellington with regular events. Halal meat is available in the main cities. Houses are often poorly insulated, so budget for heating in winter.",

  faqs: [
    { q: "Can my partner work in New Zealand while I study?", a: "Partners of students in some master's and doctoral programs, and in occupations on the skills lists, can apply for an open work visa. Check whether your specific course qualifies before planning." },
    { q: "How long can I stay after graduating?", a: "Up to three years on a Post Study Work Visa after an eligible Level 7 bachelor's degree or higher. The length and eligibility depend on your qualification and field." },
    { q: "Is New Zealand cheaper than Australia?", a: "Tuition is usually a little lower and rent outside Auckland is well below Sydney or Melbourne. Auckland itself is not cheap." },
    { q: "Why is PhD study so inexpensive?", a: "International PhD students pay the same fees as domestic students, which puts a doctorate within reach for far less than in most countries." },
    { q: "How much money must I show for the visa?", a: "Living costs for each year of study at the rate Immigration New Zealand sets, plus tuition and return travel. The rate is reviewed periodically, so confirm the current figure." },
    { q: "Which intake should I target?", a: "February has the widest choice of programs. July works well if your documents or English test are not ready in time." },
  ],
  hubFacts: [],
};
