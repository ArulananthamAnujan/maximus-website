import type { Country } from "../types";

export const australia: Country = {
  slug: "study-in-australia",
  name: "Australia",
  flag: "🇦🇺",
  region: "core",
  inHeader: true,
  blurb: "Unlimited work rights in breaks, strong graduate visas, and a two-hour time difference.",
  intro:
    "Australia has taken Bangladeshi students for decades, so the pathway is well worn and the community is large. You can work 48 hours a fortnight during term, stay two to four years after graduation on a Temporary Graduate visa, and study in a time zone only four hours ahead of Dhaka.",

  whyCards: [
    { title: "Post-study work of 2 to 4 years", body: "The Temporary Graduate visa length depends on your qualification and where you studied. Regional campuses get longer." },
    { title: "Regional study pays twice", body: "Study outside Sydney, Melbourne and Brisbane and you get extra post-study work time plus extra points towards skilled migration." },
    { title: "Work rights that cover rent", body: "48 hours a fortnight during term and unlimited hours in scheduled breaks, at Australian wage levels." },
  ],

  education: [
    { label: "Universities and colleges", value: "43 universities plus a large registered VET sector", year: "2026", source: "Department of Education / TEQSA", verified: false },
    { label: "Degree types", value: "Certificate III/IV, Diploma, Bachelor, Graduate Diploma, Master's, PhD" },
    { label: "Teaching language", value: "English" },
    { label: "Intakes", value: "February (Semester 1), July (Semester 2), and November at some providers" },
    { label: "Part-time work rule", value: "48 hours per fortnight during term, unlimited in scheduled breaks", year: "2026", source: "Department of Home Affairs", verified: false },
  ],
  countryStats: [
    { label: "Capital", value: "Canberra" },
    { label: "Population", value: "About 27 million", year: "2026", source: "Australian Bureau of Statistics", verified: false },
    { label: "Currency", value: "Australian Dollar (AUD)" },
    { label: "Official language", value: "English" },
    { label: "Time difference with Bangladesh", value: "Sydney is 5 hours ahead of Dhaka in winter, 6 in daylight saving" },
  ],
  weather: [
    { label: "Climate", value: "Seasons are reversed. December is summer, July is winter." },
    { label: "Winter (Jun–Aug)", value: "Sydney 8°C to 17°C; Melbourne 6°C to 14°C", year: "2026", source: "Bureau of Meteorology", verified: false },
    { label: "Summer (Dec–Feb)", value: "20°C to 30°C, hotter inland", year: "2026", source: "Bureau of Meteorology", verified: false },
    { label: "What to pack", value: "Sunscreen first. Melbourne needs layers all year." },
  ],

  popularSubjects: ["Information Technology", "Nursing and Health", "Business and Accounting", "Engineering", "Construction Management", "Social Work", "Hospitality Management", "Early Childhood Education"],
  universities: [
    { name: "University of Melbourne", city: "Melbourne", ranking: "Top 20 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Sydney", city: "Sydney", ranking: "Top 20 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Monash University", city: "Melbourne", ranking: "Top 40 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "RMIT University", city: "Melbourne", ranking: "Top 150 worldwide, strong in design and engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Tasmania", city: "Hobart", ranking: "Regional campus with extra post-study work time" },
    { name: "Central Queensland University", city: "Rockhampton", ranking: "Regional, wide range of vocational and degree pathways" },
    { name: "Charles Darwin University", city: "Darwin", ranking: "Regional, lower tuition and living costs" },
  ],
  costs: [
    { level: "VET Diploma", tuition: "AUD 10,000 – 18,000 per year" },
    { level: "Bachelor's degree", tuition: "AUD 28,000 – 48,000 per year" },
    { level: "Master's degree", tuition: "AUD 30,000 – 50,000 per year" },
    { level: "PhD", tuition: "AUD 35,000 – 45,000 per year", note: "Often waived with a research scholarship" },
  ],
  livingCost: { label: "Living cost", value: "AUD 1,800 – 2,500 per month in Sydney and Melbourne; AUD 1,400 – 1,900 in regional cities", year: "2026", source: "Department of Home Affairs living cost requirement and university estimates", verified: false },
  currency: { code: "AUD", name: "Australian Dollar" },

  visaName: "Student visa (subclass 500)",
  visaSteps: [
    { title: "1. Get your offer and accept it", body: "Apply to a CRICOS-registered provider and accept the offer in writing." },
    { title: "2. Pay the deposit and get the CoE", body: "The provider issues an electronic Confirmation of Enrolment after your first payment." },
    { title: "3. Arrange OSHC", body: "Overseas Student Health Cover must cover your whole visa period and is paid before you apply." },
    { title: "4. Write the Genuine Student statement", body: "You explain your study choice, your plan after the course, and your ties to Bangladesh. This is where most applications are won or lost." },
    { title: "5. Apply online through ImmiAccount", body: "Upload documents, do the medical with a panel clinic in Dhaka, and give biometrics if asked." },
  ],
  visaDocuments: ["Valid passport", "Confirmation of Enrolment (CoE)", "Genuine Student statement", "Academic transcripts and certificates", "IELTS, PTE or accepted English test result", "Evidence of funds for tuition, living costs and travel", "OSHC policy", "Health examination with a panel physician", "Sponsor documents and relationship proof", "Statement of financial capacity"],
  proofOfFunds: { label: "Proof of funds", value: "First year tuition, 12 months of living costs at the rate set by Home Affairs, and travel costs", year: "2026", source: "Department of Home Affairs", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 12 weeks from Bangladesh, longer in peak intake months", year: "2026", source: "Department of Home Affairs processing times", verified: false },

  intakes: [
    { name: "Semester 1", months: "February", applyBy: "Apply by August–October", note: "The main intake." },
    { name: "Semester 2", months: "July", applyBy: "Apply by February–April" },
    { name: "Trimester 3", months: "November", applyBy: "Apply by July–August", note: "Offered by a smaller group of providers." },
  ],
  englishRequirement: "IELTS 6.0 overall with no band under 5.5 for most bachelor's programs, and 6.5 overall for master's. PTE Academic is widely accepted.",
  noIeltsOption: "Some providers accept a Medium of Instruction letter, but a Genuine Student assessment is far stronger with a test score. For Australia we recommend sitting IELTS or PTE.",

  scholarships: [
    { name: "University international merit scholarships", who: "Applicants with strong academic results", body: "Fee reductions of 10 to 50 percent, usually assessed automatically from your application." },
    { name: "Research Training Program", who: "Master's by research and PhD applicants", body: "Covers tuition and often pays a living stipend. You need a supervisor who agrees to take you." },
    { name: "Regional campus awards", who: "Students choosing regional campuses", body: "Extra fee reductions on top of the longer post-study work rights that regional study already brings." },
  ],

  jobSectors: ["Healthcare and aged care", "Information technology", "Construction and trades", "Accounting", "Early childhood education", "Agriculture and food processing"],
  partTimeWork: { label: "Part-time work", value: "48 hours per fortnight during term, unlimited in scheduled course breaks", year: "2026", source: "Department of Home Affairs", verified: false },
  postStudyWork: { label: "Post-study work", value: "Temporary Graduate visa (subclass 485) of 2 to 4 years depending on qualification and campus location", year: "2026", source: "Department of Home Affairs", verified: false },

  cities: [
    { name: "Melbourne", body: "The largest Bangladeshi community in Australia, and the widest choice of universities. Expect changeable weather." },
    { name: "Sydney", body: "The strongest job market and the highest rent. Share housing from day one." },
    { name: "Brisbane", body: "Warmer, cheaper than Sydney, and growing fast ahead of the 2032 Olympics." },
    { name: "Adelaide", body: "Classified regional for migration purposes, so you gain extra post-study work time and points." },
  ],
  studentLife: "Dhaka students land in Melbourne and Sydney with ready-made community support, including Bangladeshi grocers, mosques and student associations. Universities provide free English support, job boards and counselling. Fair Work rules protect your wage, so never accept cash-in-hand below the legal rate.",

  faqs: [
    { q: "How many hours can I work in Australia as a student?", a: "48 hours per fortnight during term, and unlimited hours in scheduled course breaks. Working beyond the limit puts your visa at risk." },
    { q: "What is the Genuine Student requirement?", a: "You explain in writing why you chose this course and provider, what you will do afterwards, and what ties you to Bangladesh. Weak or copied statements are the most common cause of refusal." },
    { q: "Is regional study worth it?", a: "For many students, yes. Regional campuses give you an extra year or two on the Temporary Graduate visa plus additional points for skilled migration, and rent is far lower." },
    { q: "How much money do I need to show?", a: "First year tuition, twelve months of living costs at the rate Home Affairs sets, and travel costs. The living-cost figure is updated periodically, so check the current amount." },
    { q: "Can I bring my spouse to Australia?", a: "Dependants can be included for some courses, mainly at master's by research and doctoral level. Rules have tightened, so confirm for your specific course before planning." },
    { q: "How long does a subclass 500 visa take?", a: "Usually 4 to 12 weeks from Bangladesh, and longer just before February and July. Apply early so a delay does not cost you the intake." },
  ],
  hubFacts: [],
};
