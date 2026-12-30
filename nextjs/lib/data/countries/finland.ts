import type { Country } from "../types";

export const finland: Country = {
  slug: "study-in-finland",
  name: "Finland",
  flag: "🇫🇮",
  region: "europe",
  inHeader: false,
  blurb: "Generous scholarships that cut tuition by half or more, and a two-year post-study residence permit.",
  intro:
    "Finnish universities charge tuition to non-EU students but hand most of it back as scholarships, often 50 to 100 percent. Applications run through a single national portal with fixed January deadlines. After graduating you can stay two years to look for work.",

  whyCards: [
    { title: "Scholarships are the norm", body: "Most universities award 50 to 100 percent tuition scholarships to admitted international students, decided with your admission." },
    { title: "One application, several universities", body: "Studyinfo.fi lets you apply to multiple programs in one round, with a single set of documents." },
    { title: "Two years to find work", body: "A post-study residence permit of two years, in a country short of engineers and IT graduates." },
  ],

  education: [
    { label: "Universities", value: "13 universities and 22 universities of applied sciences", year: "2026", source: "Finnish National Agency for Education", verified: false },
    { label: "Degree types", value: "Bachelor (3–4 years), Master's (2 years), PhD" },
    { label: "Teaching language", value: "Finnish and Swedish, with a wide range of English-taught degrees" },
    { label: "Intakes", value: "August (main) and January (limited)" },
    { label: "Part-time work rule", value: "Up to 30 hours per week on average", year: "2026", source: "Finnish Immigration Service (Migri)", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Helsinki" },
    { label: "Population", value: "About 5.6 million", year: "2026", source: "Statistics Finland", verified: false },
    { label: "Currency", value: "Euro (EUR)" },
    { label: "Official languages", value: "Finnish and Swedish" },
    { label: "Time difference with Bangladesh", value: "Helsinki is 4 hours behind Dhaka, 3 in summer time" },
  ],
  weather: [
    { label: "Climate", value: "Long cold winters with short daylight, mild bright summers." },
    { label: "Winter (Dec–Feb)", value: "−10°C to −2°C in Helsinki, colder in Lapland", year: "2026", source: "Finnish Meteorological Institute", verified: false },
    { label: "Summer (Jun–Aug)", value: "15°C to 23°C with very long days", year: "2026", source: "Finnish Meteorological Institute", verified: false },
    { label: "What to pack", value: "Proper winter clothing bought locally, and patience for the dark months." },
  ],

  popularSubjects: ["Information Technology", "Software Engineering", "Business and International Trade", "Nursing", "Environmental Engineering", "Game Design", "Data Science"],
  universities: [
    { name: "University of Helsinki", city: "Helsinki", ranking: "Top 120 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Aalto University", city: "Espoo", ranking: "Top 120 worldwide, design and engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Turku", city: "Turku", ranking: "Top 350 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Tampere University", city: "Tampere", ranking: "Engineering and health technology" },
    { name: "LAB University of Applied Sciences", city: "Lahti", ranking: "Applied programs with industry placements" },
  ],
  costs: [
    { level: "Bachelor's degree (non-EU)", tuition: "EUR 8,000 – 12,000 per year before scholarship" },
    { level: "Master's degree (non-EU)", tuition: "EUR 10,000 – 18,000 per year before scholarship", note: "Most admitted students receive a 50–100% scholarship" },
    { level: "PhD", tuition: "No tuition fee" },
  ],
  livingCost: { label: "Living cost", value: "EUR 700 – 1,000 per month, lower outside Helsinki", year: "2026", source: "Migri income requirement and university estimates", verified: false },
  currency: { code: "EUR", name: "Euro" },

  visaName: "Residence permit for studies",
  visaSteps: [
    { title: "1. Apply through Studyinfo.fi", body: "The national portal opens in early January for the August intake, and the deadline is strict." },
    { title: "2. Sit the entrance exam or submit SAT scores", body: "Many programs require an online entrance test or accept SAT results instead." },
    { title: "3. Accept the offer and the scholarship", body: "Scholarship decisions arrive with admission. Accept within the stated window or you lose the place." },
    { title: "4. Pay tuition and show funds", body: "Pay the first instalment, then show the required income for living costs." },
    { title: "5. Apply for the residence permit", body: "Submit online through Enter Finland, then visit the VFS centre for identification." },
  ],
  visaDocuments: ["Valid passport", "Letter of admission", "Scholarship decision where applicable", "Proof of tuition payment", "Evidence of sufficient funds for living costs", "Comprehensive health insurance", "Academic transcripts and certificates", "IELTS or accepted English test result"],
  proofOfFunds: { label: "Proof of funds", value: "Sufficient funds for living costs for the permit period, at the rate set annually by Migri", year: "2026", source: "Finnish Immigration Service (Migri)", verified: false },
  processingTime: { label: "Processing time", value: "Typically 1 to 3 months after identification", year: "2026", source: "Migri", verified: false },

  intakes: [
    { name: "Autumn", months: "August / September", applyBy: "Apply in the January round", note: "The main intake. The application window is short." },
    { name: "Spring", months: "January", applyBy: "Apply in the September round", note: "Limited program choice." },
  ],
  englishRequirement: "IELTS 6.0 to 6.5, or an accepted entrance examination result.",

  scholarships: [
    { name: "University tuition fee scholarships", who: "Admitted non-EU students", body: "Commonly 50 or 100 percent of tuition, awarded with your admission decision. No separate application at most universities." },
    { name: "Living allowance top-ups", who: "Top-ranked admitted students", body: "Some universities add a modest living grant on top of a full fee waiver." },
    { name: "Doctoral positions", who: "PhD applicants", body: "Doctoral researchers are usually employed with a salary rather than paying fees." },
  ],

  jobSectors: ["Information technology and software", "Game development", "Healthcare and nursing", "Engineering", "Forestry and clean technology", "Logistics"],
  partTimeWork: { label: "Part-time work", value: "Up to 30 hours per week on average during studies", year: "2026", source: "Migri", verified: false },
  postStudyWork: { label: "Post-study work", value: "Two-year residence permit to seek work after graduation", year: "2026", source: "Migri", verified: false },

  cities: [
    { name: "Helsinki", body: "The capital, with the most jobs and the highest rent. Still cheaper than Oslo or Copenhagen." },
    { name: "Espoo", body: "Home to Aalto University and the technology corridor, connected to Helsinki by metro." },
    { name: "Tampere", body: "A large student city with engineering and health technology employers, and lower rent." },
    { name: "Turku", body: "Coastal, historic and compact, with a strong international student community." },
  ],
  studentLife: "Student unions provide subsidised meals, health services and housing, and student housing foundations offer some of the cheapest rooms in Europe. Finns are reserved but helpful once you ask. Darkness in December and January is the real challenge.",

  faqs: [
    { q: "Do I really get a scholarship in Finland?", a: "Most admitted non-EU students receive a tuition scholarship of 50 to 100 percent, decided together with admission. Treat it as likely but not guaranteed, and budget for living costs either way." },
    { q: "When do I apply?", a: "The main round for the August intake opens in early January and closes within weeks. Missing it means waiting a year, so prepare documents in the previous October." },
    { q: "Is there an entrance exam?", a: "Many programs use an online entrance test, and some accept SAT scores instead. Check the requirement for each program before you apply." },
    { q: "Can I work while studying?", a: "Yes, up to an average of 30 hours a week, which is more generous than most of Europe." },
    { q: "How long can I stay after graduating?", a: "Two years on a post-study residence permit while you look for work." },
  ],
  hubFacts: ["50–100% tuition scholarships are common", "Living cost EUR 700–1,000/month", "January application round for August entry", "Up to 30 hours of work a week", "2-year post-study permit"],
};
