import type { Country } from "../types";

export const malaysia: Country = {
  slug: "study-in-malaysia",
  name: "Malaysia",
  flag: "🇲🇾",
  region: "core",
  inHeader: true,
  blurb: "British and Australian degrees at a fraction of the cost, three hours from Dhaka.",
  intro:
    "Malaysia is where you study a UK or Australian degree without paying UK or Australian prices. Branch campuses of Monash, Nottingham and Heriot-Watt award the same certificate as the home campus. Living costs are close to Dhaka levels, the food is halal by default, and the flight is three hours.",

  whyCards: [
    { title: "The same degree, much cheaper", body: "Branch campuses award the identical UK or Australian qualification, usually at a third of the home-campus fee." },
    { title: "Easy to settle in", body: "Halal food everywhere, a large Muslim population, and English used widely in universities and business." },
    { title: "A stepping stone", body: "Many students complete two years in Malaysia and transfer to the UK or Australia for the final year." },
  ],

  education: [
    { label: "Universities", value: "20 public universities, over 400 private institutions and several foreign branch campuses", year: "2026", source: "Ministry of Higher Education Malaysia", verified: false },
    { label: "Degree types", value: "Foundation, Diploma, Bachelor, Master's, PhD" },
    { label: "Teaching language", value: "English for almost all international programs" },
    { label: "Intakes", value: "January, May and September, with some rolling monthly intakes" },
    { label: "Part-time work rule", value: "Up to 20 hours per week during breaks of 7 days or more, in approved sectors only", year: "2026", source: "Education Malaysia Global Services (EMGS)", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Kuala Lumpur" },
    { label: "Population", value: "About 35 million", year: "2026", source: "Department of Statistics Malaysia", verified: false },
    { label: "Currency", value: "Malaysian Ringgit (MYR)" },
    { label: "Official languages", value: "Malay, with English widely used" },
    { label: "Time difference with Bangladesh", value: "Kuala Lumpur is 2 hours ahead of Dhaka" },
  ],
  weather: [
    { label: "Climate", value: "Tropical all year. Very close to what you are used to in Bangladesh." },
    { label: "Temperature", value: "24°C to 33°C throughout the year", year: "2026", source: "Malaysian Meteorological Department", verified: false },
    { label: "Rain", value: "Afternoon rain is common; the monsoon is heavier on the east coast from November to February" },
    { label: "What to pack", value: "Light clothing and an umbrella. No winter gear needed." },
  ],

  popularSubjects: ["Business and Management", "Computer Science and IT", "Engineering", "Hospitality and Tourism", "Accounting and Finance", "Medicine and Allied Health", "Mass Communication", "Architecture"],
  universities: [
    { name: "Universiti Malaya", city: "Kuala Lumpur", ranking: "Top 70 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Monash University Malaysia", city: "Subang Jaya", ranking: "Australian branch campus, same degree as Melbourne" },
    { name: "University of Nottingham Malaysia", city: "Semenyih", ranking: "UK branch campus" },
    { name: "Taylor's University", city: "Subang Jaya", ranking: "Top private university, strong in hospitality", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Asia Pacific University (APU)", city: "Kuala Lumpur", ranking: "IT and computing focus, large Bangladeshi intake" },
    { name: "UCSI University", city: "Kuala Lumpur", ranking: "Broad program range with monthly intakes" },
  ],
  costs: [
    { level: "Foundation", tuition: "MYR 12,000 – 25,000 for the year" },
    { level: "Diploma", tuition: "MYR 18,000 – 35,000 for the full program" },
    { level: "Bachelor's degree", tuition: "MYR 25,000 – 50,000 per year", note: "Branch campuses sit at the top of this range" },
    { level: "Master's degree", tuition: "MYR 25,000 – 60,000 for the full program" },
  ],
  livingCost: { label: "Living cost", value: "MYR 1,500 – 2,500 per month in Kuala Lumpur, less in Penang and Johor", year: "2026", source: "EMGS student cost guidance", verified: false },
  currency: { code: "MYR", name: "Malaysian Ringgit" },

  visaName: "Student Pass (processed through EMGS)",
  visaSteps: [
    { title: "1. Apply to the university", body: "Most private universities accept applications directly and respond within two weeks." },
    { title: "2. University applies to EMGS", body: "Education Malaysia Global Services handles the Student Pass application on your behalf once you accept the offer." },
    { title: "3. Medical screening", body: "A pre-arrival medical in Bangladesh, then a second screening within seven days of arriving in Malaysia." },
    { title: "4. Receive the Visa Approval Letter", body: "The VAL is emailed to you. You travel on it and the pass is endorsed in your passport after arrival." },
    { title: "5. Single Entry Visa if required", body: "Bangladeshi passport holders apply for the Single Entry Visa at the Malaysian High Commission in Dhaka before flying." },
  ],
  visaDocuments: ["Valid passport with at least 12 months remaining", "Offer letter from the institution", "Academic transcripts and certificates, attested where asked", "English test result or Medium of Instruction letter", "Pre-arrival medical report", "Bank statement showing funds", "Passport photographs on white background", "EMGS application and fee receipts"],
  proofOfFunds: { label: "Proof of funds", value: "Tuition for the first year plus living costs for the first year", year: "2026", source: "EMGS", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 8 weeks through EMGS", year: "2026", source: "EMGS", verified: false },

  intakes: [
    { name: "January", months: "January / February", applyBy: "Apply by October–November" },
    { name: "May", months: "May / June", applyBy: "Apply by February–March" },
    { name: "September", months: "September / October", applyBy: "Apply by June–July", note: "The largest intake." },
  ],
  englishRequirement: "IELTS 5.0 to 6.0 depending on the program, or a Medium of Instruction letter at many private universities.",
  noIeltsOption: "Many Malaysian private universities accept a Medium of Instruction certificate from your previous institution, or place you in a short intensive English program instead.",

  scholarships: [
    { name: "University merit scholarships", who: "Students with strong HSC or Diploma results", body: "Private universities commonly cut 20 to 50 percent of tuition based on your GPA." },
    { name: "Malaysia International Scholarship (MIS)", who: "Master's and PhD applicants", body: "Government scholarship covering tuition and a monthly allowance. Competitive and limited in number." },
    { name: "Early-bird and sibling discounts", who: "Students who apply ahead of the intake", body: "Smaller reductions, but they stack with merit awards at several universities." },
  ],

  jobSectors: ["Information technology", "Manufacturing and electronics", "Oil, gas and engineering", "Hospitality and tourism", "Finance and shared services", "Logistics"],
  partTimeWork: { label: "Part-time work", value: "Up to 20 hours per week during semester breaks of 7 days or more, in approved sectors", year: "2026", source: "EMGS", verified: false },
  postStudyWork: { label: "Post-study work", value: "No general post-study work visa. Graduates need an employer to sponsor an Employment Pass.", year: "2026", source: "Immigration Department of Malaysia", verified: false },

  cities: [
    { name: "Kuala Lumpur", body: "Most universities, most jobs, and the highest rent, which is still low by Western standards." },
    { name: "Subang Jaya and Petaling Jaya", body: "The student belt just outside KL, where Monash and Taylor's sit. Cheaper rooms and easy transport." },
    { name: "Penang", body: "Island living, an electronics manufacturing hub, and famously good food." },
    { name: "Johor Bahru", body: "Across the bridge from Singapore, with EduCity branch campuses and lower costs." },
  ],
  studentLife: "This is the easiest adjustment of any destination on this site. Halal food is the default, Friday prayers are standard, and the Bangladeshi community is large. Most students live in shared condominiums near campus with a shuttle bus.",

  faqs: [
    { q: "Is a Malaysian degree recognised in Bangladesh?", a: "Yes, and a branch campus degree from Monash, Nottingham or Heriot-Watt is the same certificate as the home campus awards. Check that your chosen institution is registered with the Ministry of Higher Education." },
    { q: "Can I work while studying in Malaysia?", a: "Only during semester breaks of seven days or more, up to 20 hours a week, and only in approved sectors such as restaurants and retail. Do not plan to cover your fees with part-time work." },
    { q: "Can I transfer from Malaysia to the UK or Australia?", a: "Yes, and many students plan it that way. Twinning and 2+1 programs let you finish the final year at the home campus and receive the same degree." },
    { q: "Do I need IELTS for Malaysia?", a: "Often not. Many private universities accept a Medium of Instruction letter or place you in a short English program. Branch campuses usually do want IELTS." },
    { q: "How much does it cost in total per year?", a: "For most private universities, budget tuition plus MYR 18,000 to 30,000 a year for living. That total is usually well under half the equivalent in Australia." },
    { q: "Can I stay and work after graduating?", a: "There is no automatic post-study work visa. You need an employer to sponsor an Employment Pass, which is realistic in IT, engineering and shared services." },
  ],
  hubFacts: [],
};
