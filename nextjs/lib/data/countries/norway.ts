import type { Country } from "../types";

export const norway: Country = {
  slug: "study-in-norway",
  name: "Norway",
  flag: "🇳🇴",
  region: "europe",
  inHeader: false,
  blurb: "Small cohorts, English-taught master's programs, and some of Europe's highest graduate wages.",
  intro:
    "Norway is expensive to live in and pays accordingly. Public universities now charge tuition to non-EU students, so the old free-study route has closed, but class sizes are small and the research funding is strong. Part-time work pays well enough to matter.",

  whyCards: [
    { title: "High wages, even part time", body: "Norwegian minimum pay levels are among the highest in Europe, so 20 hours a week covers a real share of your costs." },
    { title: "English-taught master's programs", body: "Most master's degrees at the big universities are taught entirely in English, especially in engineering and marine science." },
    { title: "Safe and well organised", body: "Low crime, reliable public services, and universities that take student welfare seriously." },
  ],

  education: [
    { label: "Universities", value: "10 universities and a number of university colleges", year: "2026", source: "Norwegian Directorate for Higher Education and Skills", verified: false },
    { label: "Degree types", value: "Bachelor (3 years), Master's (2 years), PhD" },
    { label: "Teaching language", value: "Norwegian at bachelor level; English for most master's programs" },
    { label: "Intakes", value: "August, with limited January entry" },
    { label: "Part-time work rule", value: "Up to 20 hours per week during term", year: "2026", source: "UDI (Norwegian Directorate of Immigration)", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Oslo" },
    { label: "Population", value: "About 5.6 million", year: "2026", source: "Statistics Norway", verified: false },
    { label: "Currency", value: "Norwegian Krone (NOK)" },
    { label: "Official language", value: "Norwegian" },
    { label: "Time difference with Bangladesh", value: "Oslo is 5 hours behind Dhaka, 4 in summer time" },
  ],
  weather: [
    { label: "Climate", value: "Cold winters with limited daylight, mild summers with very long days." },
    { label: "Winter (Dec–Feb)", value: "Oslo −7°C to 0°C; darker and colder further north", year: "2026", source: "Norwegian Meteorological Institute", verified: false },
    { label: "Summer (Jun–Aug)", value: "13°C to 22°C with daylight until late evening", year: "2026", source: "Norwegian Meteorological Institute", verified: false },
    { label: "What to pack", value: "Serious winter gear and a vitamin D supplement for the dark months." },
  ],

  popularSubjects: ["Renewable Energy", "Marine and Offshore Engineering", "Computer Science", "Environmental Science", "Business and Economics", "Public Health", "Data Science"],
  universities: [
    { name: "University of Oslo", city: "Oslo", ranking: "Top 120 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "NTNU", city: "Trondheim", ranking: "Top 300 worldwide, engineering focus", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Bergen", city: "Bergen", ranking: "Top 300 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "UiT The Arctic University of Norway", city: "Tromsø", ranking: "Arctic and marine research" },
    { name: "University of Stavanger", city: "Stavanger", ranking: "Energy and petroleum engineering" },
  ],
  costs: [
    { level: "Public university, non-EU student", tuition: "NOK 130,000 – 400,000 per year depending on program", note: "Tuition for non-EU students was introduced in 2023; check the exact figure with the university" },
    { level: "Semester fee", tuition: "NOK 600 – 800 per semester", note: "Covers student welfare services and the exam fee" },
  ],
  livingCost: { label: "Living cost", value: "NOK 12,000 – 16,000 per month, higher in Oslo", year: "2026", source: "UDI maintenance requirement and university estimates", verified: false },
  currency: { code: "NOK", name: "Norwegian Krone" },

  visaName: "Student residence permit",
  visaSteps: [
    { title: "1. Secure admission", body: "Apply directly to the university. Deadlines for non-EU applicants are early, often December to February for an August start." },
    { title: "2. Transfer funds to the university account", body: "You must show the full maintenance amount, usually deposited into a Norwegian university deposit account." },
    { title: "3. Arrange accommodation", body: "A signed housing contract is part of the application, so apply for student housing as soon as you are admitted." },
    { title: "4. Apply through the Norwegian portal", body: "Submit online, pay the fee, then book an appointment at the VFS centre or the embassy handling Bangladesh." },
    { title: "5. Register after arrival", body: "Report to the police within the required period and collect your residence card." },
  ],
  visaDocuments: ["Valid passport", "Admission letter from a Norwegian institution", "Proof of maintenance funds in an approved account", "Accommodation contract", "Academic transcripts and certificates", "IELTS or accepted English test result", "Completed application and fee receipt", "Passport photographs"],
  proofOfFunds: { label: "Proof of funds", value: "Full maintenance for one academic year, set annually by UDI and usually held in a Norwegian deposit account", year: "2026", source: "UDI", verified: false },
  processingTime: { label: "Processing time", value: "Typically 8 to 12 weeks, sometimes longer", year: "2026", source: "UDI", verified: false },

  intakes: [
    { name: "Autumn", months: "August", applyBy: "Apply by December–February", note: "The main and in most cases the only intake for non-EU students." },
    { name: "Spring", months: "January", applyBy: "Apply by September", note: "Very limited program choice." },
  ],
  englishRequirement: "IELTS 6.5 overall with no band under 5.5 for most master's programs.",

  scholarships: [
    { name: "University tuition waivers", who: "Selected non-EU master's applicants", body: "Several universities set aside waivers for students from developing countries. Numbers are small and competition is high." },
    { name: "Quota-style partnership awards", who: "Applicants through institutional partnerships", body: "Some programs fund students through research or development partnerships. Ask the department directly." },
    { name: "Erasmus+ joint master's", who: "Applicants to joint European programs", body: "Fully funded places at Norwegian universities within joint degrees." },
  ],

  jobSectors: ["Energy and renewables", "Maritime and offshore", "Information technology", "Healthcare", "Engineering", "Research"],
  partTimeWork: { label: "Part-time work", value: "Up to 20 hours per week during term, full time in holidays", year: "2026", source: "UDI", verified: false },
  postStudyWork: { label: "Post-study work", value: "Job-seeker residence permit for up to one year after graduation", year: "2026", source: "UDI", verified: false },

  cities: [
    { name: "Oslo", body: "The capital and the job market, with the highest rent in the country." },
    { name: "Trondheim", body: "A student city built around NTNU, cheaper than Oslo and strong in engineering." },
    { name: "Bergen", body: "Coastal and famously rainy, with marine and energy research." },
    { name: "Stavanger", body: "The energy capital, where petroleum and renewables employers sit." },
  ],
  studentLife: "Student welfare organisations run subsidised housing, health services and gyms. Groceries are expensive, so students cook at home and buy in bulk. Winter darkness is a genuine adjustment; universities run support programs for it.",

  faqs: [
    { q: "Is study in Norway still free?", a: "Not for non-EU students. Tuition for students outside the EU and EEA was introduced in 2023. Check the exact fee with the university, as it varies widely by program." },
    { q: "How much money do I need to show?", a: "A full year of maintenance set annually by UDI, usually deposited into a Norwegian university account. Confirm the current figure before you transfer." },
    { q: "Do I need Norwegian?", a: "Not for an English-taught master's, but part-time work and most graduate jobs expect it. Free or cheap language courses are available at the universities." },
    { q: "Can I work enough to cover my costs?", a: "Part-time wages are high, but so are rent and food. Twenty hours a week helps substantially; it does not replace funding." },
    { q: "Can I stay after I graduate?", a: "Yes, you can apply for a job-seeker permit for up to a year and convert it to a work permit once hired." },
  ],
  hubFacts: ["Tuition now applies to non-EU students", "Living cost NOK 12,000–16,000/month", "August intake", "English-taught master's programs", "1-year job-seeker permit"],
};
