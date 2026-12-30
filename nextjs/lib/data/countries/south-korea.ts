import type { Country } from "../types";

export const southKorea: Country = {
  slug: "study-in-south-korea",
  name: "South Korea",
  flag: "🇰🇷",
  region: "core",
  inHeader: true,
  blurb: "Low tuition, heavy government scholarships, and a tech industry that hires graduates.",
  intro:
    "South Korea is the cheapest serious destination on this list once scholarships are counted. Most universities cut 30 to 70 percent of tuition for international students with good grades. You can work part time after six months, and the big technology and manufacturing firms recruit from Korean campuses.",

  whyCards: [
    { title: "Tuition after scholarship is low", body: "Most universities reduce tuition by 30 to 70 percent for international students. Some government scholarships cover everything, including airfare." },
    { title: "English-taught degrees exist", body: "Hundreds of bachelor's and master's programs are taught fully in English, especially in engineering, business and IT." },
    { title: "Industry on the doorstep", body: "Samsung, LG, Hyundai, SK and Naver all recruit from Korean campuses, and internships are built into many programs." },
  ],

  education: [
    { label: "Universities", value: "Around 370 higher education institutions", year: "2026", source: "Korean Ministry of Education", verified: false },
    { label: "Degree types", value: "Bachelor (4 years), Master's (2 years), PhD, plus 1-year Korean language programs" },
    { label: "Teaching language", value: "Korean, with a large number of English-taught programs" },
    { label: "Intakes", value: "March (Spring) and September (Fall)" },
    { label: "Part-time work rule", value: "Up to 25 hours per week during term after 6 months, with university permission", year: "2026", source: "Korea Immigration Service", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Seoul" },
    { label: "Population", value: "About 51 million", year: "2026", source: "Statistics Korea", verified: false },
    { label: "Currency", value: "South Korean Won (KRW)" },
    { label: "Official language", value: "Korean" },
    { label: "Time difference with Bangladesh", value: "Seoul is 3 hours ahead of Dhaka" },
  ],
  weather: [
    { label: "Climate", value: "Four seasons, with a hot humid summer close to what you know and a dry cold winter." },
    { label: "Winter (Dec–Feb)", value: "Seoul −6°C to 3°C", year: "2026", source: "Korea Meteorological Administration", verified: false },
    { label: "Summer (Jun–Aug)", value: "23°C to 31°C with a monsoon in July", year: "2026", source: "Korea Meteorological Administration", verified: false },
    { label: "What to pack", value: "A proper winter coat. Summer will feel familiar; winter will not." },
  ],

  popularSubjects: ["Computer Science and IT", "Electrical and Electronic Engineering", "Business and Trade", "Korean Language", "Mechanical Engineering", "Media and Design", "Hotel and Tourism Management"],
  universities: [
    { name: "Seoul National University", city: "Seoul", ranking: "Top 40 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "KAIST", city: "Daejeon", ranking: "Top 60 worldwide, science and engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Yonsei University", city: "Seoul", ranking: "Top 80 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Korea University", city: "Seoul", ranking: "Top 80 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Sungkyunkwan University", city: "Seoul", ranking: "Top 150 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Kyungpook National University", city: "Daegu", ranking: "National university, generous scholarship rates" },
  ],
  costs: [
    { level: "Korean language program", tuition: "KRW 1,400,000 – 1,800,000 per 10-week term" },
    { level: "Bachelor's degree", tuition: "KRW 4,000,000 – 9,000,000 per year", note: "Before scholarship. Most students pay far less." },
    { level: "Master's degree", tuition: "KRW 5,000,000 – 11,000,000 per year", note: "Engineering costs more than humanities" },
  ],
  livingCost: { label: "Living cost", value: "KRW 700,000 – 1,100,000 per month, lower outside Seoul; a dormitory room is the cheapest option", year: "2026", source: "University cost-of-living estimates", verified: false },
  currency: { code: "KRW", name: "South Korean Won" },

  visaName: "D-2 student visa (D-4 for language programs)",
  visaSteps: [
    { title: "1. Secure admission", body: "Apply directly to the university. Korean universities handle most applications themselves, not through a central portal." },
    { title: "2. Receive the Certificate of Admission", body: "The university issues a standard admission certificate and, in many cases, applies for your visa issuance number." },
    { title: "3. Prepare financial documents", body: "Bank statements must sit in the account for the required period. Sudden deposits are the most common reason for refusal." },
    { title: "4. Apply at the Korean Embassy in Dhaka", body: "Submit the application with originals. Some applicants are called for interview." },
    { title: "5. Register after arrival", body: "Apply for your Alien Registration Card within 90 days of landing." },
  ],
  visaDocuments: ["Valid passport", "Certificate of Admission from the university", "Academic transcripts and certificates, attested", "Bank statement showing required funds, held for the required period", "Sponsor documents and relationship proof", "Tuberculosis test certificate from an approved centre", "Passport photographs", "Visa application form and fee"],
  proofOfFunds: { label: "Proof of funds", value: "Around USD 20,000 equivalent for a degree program, held in the account for the required period", year: "2026", source: "Korean Embassy Dhaka", verified: false },
  processingTime: { label: "Processing time", value: "Typically 3 to 6 weeks after submission in Dhaka", year: "2026", source: "Korean Embassy Dhaka", verified: false },

  intakes: [
    { name: "Spring", months: "March", applyBy: "Apply by September–November", note: "The bigger intake for degree programs." },
    { name: "Fall", months: "September", applyBy: "Apply by March–May" },
  ],
  englishRequirement: "IELTS 5.5 to 6.5 for English-taught programs. Korean-taught programs need TOPIK level 3 or above.",
  noIeltsOption: "Some universities waive IELTS if your previous degree was taught in English and you provide a medium of instruction certificate.",

  scholarships: [
    { name: "Global Korea Scholarship (GKS)", who: "Strong academic records at Bachelor and Master's level", body: "Government scholarship covering tuition, a monthly stipend, airfare and a year of Korean language study. Applications usually open between February and March." },
    { name: "University tuition reduction", who: "Almost all international students", body: "Universities commonly cut 30 to 70 percent of tuition based on your grades, and keep it if you maintain a minimum GPA." },
    { name: "TOPIK-based awards", who: "Students with Korean language ability", body: "Extra reductions for TOPIK level 3 and above, which is worth planning for if you study a language year first." },
  ],

  jobSectors: ["Electronics and semiconductors", "IT and software", "Automotive manufacturing", "Trade and logistics", "Beauty and cosmetics", "Tourism and hospitality"],
  partTimeWork: { label: "Part-time work", value: "Up to 25 hours per week during term after your first 6 months, with permission", year: "2026", source: "Korea Immigration Service", verified: false },
  postStudyWork: { label: "Post-study work", value: "D-10 job-seeking visa for up to 2 years after graduation", year: "2026", source: "Korea Immigration Service", verified: false },

  cities: [
    { name: "Seoul", body: "Everything is here, and so is the highest rent. Dormitory first, then share a room with a classmate." },
    { name: "Busan", body: "Coastal, cheaper, and strong in logistics and shipping. Summers feel like Chattogram." },
    { name: "Daejeon", body: "The research city. KAIST and government labs mean engineering students find work nearby." },
    { name: "Daegu", body: "Low cost of living and national universities with high scholarship rates." },
  ],
  studentLife: "Korean campuses run dormitories, buddy programs and free Korean classes. Learning basic Korean matters more than in any other destination on this site, because part-time jobs and daily life run in Korean. Halal food is available in Seoul, Busan and Ansan, less so elsewhere.",

  faqs: [
    { q: "Is South Korea cheaper than Canada or Australia?", a: "Yes, usually by a wide margin, because most universities cut tuition by 30 to 70 percent for international students and dormitory rent is low. Living costs outside Seoul are modest." },
    { q: "Do I need to know Korean?", a: "Not for an English-taught degree, but you will need it for a part-time job and for daily life. Most students take the free campus classes and sit TOPIK in their first year." },
    { q: "What is the Global Korea Scholarship?", a: "A government scholarship that covers tuition, a monthly stipend, airfare and a year of language study. It is competitive and the application window is short, so prepare documents months ahead." },
    { q: "Can I work while studying in Korea?", a: "Yes, usually after your first six months, up to 25 hours a week during term with university permission. Hours and conditions are set by immigration and change, so confirm the current rule." },
    { q: "Why do Korean student visas get refused?", a: "Most refusals from Bangladesh come down to bank statements that were funded suddenly before the application, or documents that do not match. Keep funds in place for the full required period." },
    { q: "Can I stay in Korea after I graduate?", a: "You can apply for a D-10 job-seeking visa for up to two years, and switch to a work visa once you are hired." },
  ],
  hubFacts: [],
};
