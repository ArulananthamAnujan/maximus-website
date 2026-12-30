import type { Country } from "../types";

export const uk: Country = {
  slug: "study-in-uk",
  name: "UK",
  theName: "the UK",
  flag: "🇬🇧",
  region: "core",
  inHeader: true,
  blurb: "One-year master's degrees, two years of post-study work, and names employers know.",
  intro:
    "A UK master's takes one year, not two, so you finish and start earning sooner. The Graduate Route lets you stay and work for two years after you finish. The trade-off is higher tuition and stricter financial evidence than most destinations.",

  whyCards: [
    { title: "One-year master's", body: "You pay one year of tuition and one year of living costs instead of two. For most students that is the single biggest saving available anywhere." },
    { title: "Graduate Route", body: "Stay and work for two years after you finish, in any job, without needing a sponsor first." },
    { title: "Degrees that carry weight", body: "UK qualifications are recognised across the Gulf, Europe and South Asia, which matters if you plan to return." },
  ],

  education: [
    { label: "Universities", value: "Around 160 recognised universities", year: "2026", source: "Universities UK", verified: false },
    { label: "Degree types", value: "Foundation, Bachelor (3 years), Master's (1 year), PhD" },
    { label: "Teaching language", value: "English" },
    { label: "Intakes", value: "September, January, and May at some universities" },
    { label: "Part-time work rule", value: "20 hours per week during term for degree-level students", year: "2026", source: "UK Home Office", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "London" },
    { label: "Population", value: "About 69 million", year: "2026", source: "Office for National Statistics", verified: false },
    { label: "Currency", value: "Pound Sterling (GBP)" },
    { label: "Official language", value: "English" },
    { label: "Time difference with Bangladesh", value: "London is 6 hours behind Dhaka" },
  ],
  weather: [
    { label: "Climate", value: "Mild and wet. Rarely very cold, rarely very hot, often grey." },
    { label: "Winter (Dec–Feb)", value: "2°C to 8°C in most cities", year: "2026", source: "Met Office", verified: false },
    { label: "Summer (Jun–Aug)", value: "15°C to 23°C", year: "2026", source: "Met Office", verified: false },
    { label: "What to pack", value: "A waterproof jacket matters more than a heavy coat." },
  ],

  popularSubjects: ["Business and Management", "Computer Science and IT", "Public Health", "Engineering", "Accounting and Finance", "Law", "Nursing", "Data Science"],
  universities: [
    { name: "University of Oxford", city: "Oxford", ranking: "Top 5 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Imperial College London", city: "London", ranking: "Top 5 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Manchester", city: "Manchester", ranking: "Top 40 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Glasgow", city: "Glasgow", ranking: "Top 80 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Coventry University", city: "Coventry", ranking: "Large international intake, January and May starts" },
    { name: "University of Hertfordshire", city: "Hatfield", ranking: "Popular with Bangladeshi master's students" },
    { name: "Teesside University", city: "Middlesbrough", ranking: "Lower tuition and living costs than the south" },
  ],
  costs: [
    { level: "Foundation year", tuition: "GBP 11,000 – 16,000 per year" },
    { level: "Bachelor's degree", tuition: "GBP 14,000 – 26,000 per year" },
    { level: "Master's degree", tuition: "GBP 14,000 – 30,000 for the full year", note: "One year, so this is the total, not per year" },
  ],
  livingCost: { label: "Living cost", value: "GBP 1,100 – 1,500 per month in London; GBP 800 – 1,100 outside London", year: "2026", source: "UKCISA and Home Office maintenance rates", verified: false },
  currency: { code: "GBP", name: "Pound Sterling" },

  visaName: "Student visa (formerly Tier 4)",
  visaSteps: [
    { title: "1. Get an unconditional offer", body: "Meet every condition on your offer letter, including English and academic documents." },
    { title: "2. Pay the deposit and get your CAS", body: "The university issues a Confirmation of Acceptance for Studies with a reference number you need for the visa." },
    { title: "3. Hold the maintenance funds", body: "Your funds must sit in an acceptable account for 28 consecutive days, and the closing balance must be dated within 31 days of applying." },
    { title: "4. Pay the Immigration Health Surcharge", body: "Paid per year of your visa. This gives you NHS access." },
    { title: "5. Apply online and attend the visa centre", body: "Submit biometrics and documents in Dhaka, then collect your decision." },
  ],
  visaDocuments: ["Valid passport", "CAS from a licensed sponsor", "Academic transcripts and certificates", "IELTS for UKVI or an accepted English test", "28-day bank statement meeting maintenance requirements", "Tuberculosis test certificate from an approved clinic", "Immigration Health Surcharge payment receipt", "Sponsor letter and relationship documents where funds are not your own"],
  proofOfFunds: { label: "Proof of funds", value: "Course fees for the first year plus 9 months of living costs, held for 28 consecutive days", year: "2026", source: "UK Home Office Student route guidance", verified: false },
  processingTime: { label: "Processing time", value: "Typically 3 weeks under standard service from Bangladesh", year: "2026", source: "UK Home Office", verified: false },

  intakes: [
    { name: "September", months: "September", applyBy: "Apply by March–June", note: "The main intake, widest program choice." },
    { name: "January", months: "January", applyBy: "Apply by August–October", note: "Popular with Bangladeshi master's students." },
    { name: "May", months: "May", applyBy: "Apply by January–February", note: "Offered by a smaller group of universities." },
  ],
  englishRequirement: "IELTS for UKVI, usually 6.0 overall with 5.5 in each band for undergraduate and 6.5 overall for master's. PTE Academic UKVI is accepted by many universities.",
  noIeltsOption: "Some universities accept a Medium of Instruction letter or their own online English test for applicants from Bangladesh. The university must be allowed to do this under its sponsor licence, so confirm before you rely on it.",

  scholarships: [
    { name: "Chevening Scholarship", who: "Applicants with at least two years of work experience", body: "Fully funded master's scholarship from the UK government, including tuition, living costs and flights. Applications open around August." },
    { name: "University international awards", who: "Most self-funded students", body: "Partial fee waivers of GBP 2,000 to 6,000, often automatic on your academic score. Ask us which universities apply them without a separate form." },
    { name: "Commonwealth Scholarships", who: "Master's and PhD applicants in development-related fields", body: "Fully funded and highly competitive, with its own application cycle." },
  ],

  jobSectors: ["Health and social care", "Information technology", "Accounting and finance", "Logistics", "Hospitality", "Education"],
  partTimeWork: { label: "Part-time work", value: "20 hours per week during term, full time in vacation, for degree-level students", year: "2026", source: "UK Home Office", verified: false },
  postStudyWork: { label: "Post-study work", value: "Graduate Route of 2 years after a bachelor's or master's, 3 years after a PhD", year: "2026", source: "UK Home Office", verified: false },

  cities: [
    { name: "London", body: "The most jobs and the highest rent in the country. Budget at least GBP 1,100 a month before tuition." },
    { name: "Manchester", body: "Large student population, strong media and tech employers, rent well below London." },
    { name: "Birmingham", body: "Central, well connected, and home to a large Bangladeshi community." },
    { name: "Glasgow", body: "Lower living costs and Scottish universities with strong research reputations." },
  ],
  studentLife: "Most universities run a Bangladeshi or South Asian society, and halal food is easy to find in London, Birmingham, Manchester and Luton. Student unions handle housing advice and part-time job boards. Register with a GP in your first month.",

  faqs: [
    { q: "How much bank balance do I need for a UK student visa?", a: "Your first year tuition minus any deposit paid, plus living costs for 9 months. The money must sit in an acceptable account for 28 consecutive days, and your statement must be dated within 31 days of applying." },
    { q: "Can I study in the UK without IELTS?", a: "Some universities accept a Medium of Instruction letter or their own English test for Bangladeshi applicants. It depends on the university's sponsor licence, so confirm it in writing before you skip the test." },
    { q: "Is a one-year master's respected?", a: "Yes. The one-year master's is the standard UK format and employers both in the UK and in Bangladesh treat it as a full postgraduate degree." },
    { q: "What is the Graduate Route?", a: "A post-study visa that lets you work in any job for two years after a bachelor's or master's, without a sponsor. You apply from inside the UK before your student visa ends." },
    { q: "Can I bring my family on a UK student visa?", a: "Dependants are now limited to students on research postgraduate programs and government-sponsored courses. Taught master's students generally cannot bring dependants." },
    { q: "Which intake should I choose, September or January?", a: "September has the widest program choice and most scholarship money. January works well if your documents or IELTS are not ready, and competition for places is slightly lower." },
  ],
  hubFacts: [],
};
