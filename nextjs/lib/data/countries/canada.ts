import type { Country } from "../types";

export const canada: Country = {
  slug: "study-in-canada",
  name: "Canada",
  flag: "🇨🇦",
  region: "core",
  inHeader: true,
  blurb:
    "Work while you study, a three-year post-study permit, and a clear road to permanent residence.",
  intro:
    "Canada takes more Bangladeshi students every year than almost any other destination. You can work 24 hours a week during term, stay up to three years after you graduate, and use that work experience to apply for permanent residence. This page covers what it costs, what you need, and how long the visa takes.",

  whyCards: [
    {
      title: "A real pathway to PR",
      body: "Work after graduation counts towards permanent residence through Express Entry. Few countries connect study and settlement this directly.",
    },
    {
      title: "Earn while you learn",
      body: "You can work up to 24 hours a week off campus during term and full time in scheduled breaks, which covers a good part of your living costs.",
    },
    {
      title: "Degrees employers recognise",
      body: "Canadian qualifications are accepted across North America, and co-op programs put you in a paid workplace before you finish.",
    },
  ],

  education: [
    { label: "Universities and colleges", value: "Around 100 universities and 150+ public colleges", year: "2026", source: "Universities Canada / Colleges and Institutes Canada", verified: false },
    { label: "Degree types", value: "Diploma, Advanced Diploma, Bachelor, Post-graduate Certificate, Master's, PhD" },
    { label: "Teaching language", value: "English, and French in Quebec" },
    { label: "Intakes", value: "September (Fall), January (Winter), May (Summer)" },
    { label: "Part-time work rule", value: "Up to 24 hours per week off campus during term", year: "2026", source: "IRCC", sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship.html", verified: false },
  ],

  countryStats: [
    { label: "Capital", value: "Ottawa" },
    { label: "Population", value: "About 41 million", year: "2026", source: "Statistics Canada", verified: false },
    { label: "Currency", value: "Canadian Dollar (CAD)" },
    { label: "Official languages", value: "English and French" },
    { label: "Time difference with Bangladesh", value: "Toronto is 11 hours behind Dhaka; Vancouver is 14 hours behind" },
  ],

  weather: [
    { label: "Climate", value: "Four clear seasons. Much colder than Bangladesh for roughly five months of the year." },
    { label: "Winter (Dec–Feb)", value: "Toronto −6°C to 0°C; Winnipeg can fall below −20°C", year: "2026", source: "Environment and Climate Change Canada", verified: false },
    { label: "Summer (Jun–Aug)", value: "20°C to 28°C in most student cities", year: "2026", source: "Environment and Climate Change Canada", verified: false },
    { label: "What to pack", value: "Buy your winter coat and boots in Canada. Bangladeshi winter clothing is not enough." },
  ],

  popularSubjects: [
    "Computer Science and IT",
    "Business and Management",
    "Engineering",
    "Health and Nursing",
    "Data Analytics",
    "Hospitality and Tourism",
    "Supply Chain and Logistics",
    "Early Childhood Education",
  ],

  universities: [
    { name: "University of Toronto", city: "Toronto", ranking: "Top 25 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of British Columbia", city: "Vancouver", ranking: "Top 40 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "McGill University", city: "Montreal", ranking: "Top 35 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Alberta", city: "Edmonton", ranking: "Top 120 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Waterloo", city: "Waterloo", ranking: "Known for co-op and engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Seneca Polytechnic", city: "Toronto", ranking: "Large public college, strong diploma and PG certificate intake" },
    { name: "Conestoga College", city: "Kitchener", ranking: "Public college with heavy Bangladeshi enrolment" },
    { name: "Humber Polytechnic", city: "Toronto", ranking: "Public college, business and media programs" },
  ],

  costs: [
    { level: "College diploma / advanced diploma", tuition: "CAD 15,000 – 20,000 per year", note: "Two to three years" },
    { level: "Post-graduate certificate", tuition: "CAD 15,000 – 22,000 per year", note: "One to two years" },
    { level: "Bachelor's degree", tuition: "CAD 25,000 – 45,000 per year" },
    { level: "Master's degree", tuition: "CAD 20,000 – 45,000 per year", note: "Course-based master's are usually cheaper than research ones" },
  ],
  livingCost: {
    label: "Living cost",
    value: "CAD 1,200 – 1,800 per month in Toronto and Vancouver; CAD 900 – 1,300 in smaller cities",
    year: "2026",
    source: "IRCC cost-of-living guidance and university estimates",
    verified: false,
  },
  currency: { code: "CAD", name: "Canadian Dollar" },

  visaName: "Canada study permit",
  visaSteps: [
    { title: "1. Get your Letter of Acceptance", body: "Apply to a Designated Learning Institution (DLI) and accept the offer. Only a DLI letter works for a study permit." },
    { title: "2. Get your Provincial Attestation Letter", body: "Most applicants now need a PAL or TAL from the province where they will study. Your institution issues it after you pay the deposit." },
    { title: "3. Pay tuition and the GIC", body: "Pay the first instalment of tuition and buy a Guaranteed Investment Certificate to show living costs." },
    { title: "4. Medical and biometrics", body: "Do your upfront medical with an IRCC panel physician in Dhaka, then give biometrics at the VFS centre." },
    { title: "5. Submit online and wait", body: "Apply on the IRCC portal with your study plan, funds and documents. Track the application there." },
  ],
  visaDocuments: [
    "Valid passport",
    "Letter of Acceptance from a Designated Learning Institution",
    "Provincial Attestation Letter (PAL/TAL) where required",
    "Proof of tuition payment",
    "Guaranteed Investment Certificate (GIC)",
    "Bank statements and sponsor documents covering the funds",
    "Academic transcripts and certificates",
    "IELTS, PTE or equivalent score report",
    "Upfront medical examination",
    "Statement of purpose explaining your study plan and your ties to Bangladesh",
    "Passport-size photographs to IRCC specification",
  ],
  proofOfFunds: {
    label: "Proof of funds",
    value: "First year tuition plus a GIC covering living costs for one year, outside Quebec",
    year: "2026",
    source: "IRCC — financial requirement for study permit applicants",
    sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
    verified: false,
  },
  processingTime: {
    label: "Processing time",
    value: "Typically 6 to 12 weeks from Bangladesh once biometrics are given",
    year: "2026",
    source: "IRCC processing time tool",
    verified: false,
  },

  intakes: [
    { name: "Fall", months: "September", applyBy: "Apply by February–April", note: "The main intake. Most programs and most scholarship money sit here." },
    { name: "Winter", months: "January", applyBy: "Apply by June–August", note: "Good second option if you miss September." },
    { name: "Summer", months: "May", applyBy: "Apply by October–December", note: "Limited programs, mostly at colleges." },
  ],
  englishRequirement:
    "IELTS 6.0 overall with no band under 5.5 for most college programs, and 6.5 overall for most university degrees. PTE and TOEFL are widely accepted.",
  noIeltsOption:
    "A few colleges accept Duolingo or their own English test, but the study permit is stronger with a recognised IELTS or PTE score. We rarely recommend the no-IELTS route for Canada.",

  scholarships: [
    { name: "University entrance scholarships", who: "High achievers at Bachelor level", body: "Many universities award CAD 2,000 to 10,000 automatically on your admission score. No separate form in most cases." },
    { name: "Graduate funding and assistantships", who: "Research master's and PhD applicants", body: "Research supervisors fund students through teaching or research assistantships. Contact the supervisor before you apply." },
    { name: "College bursaries", who: "Diploma and PG certificate students", body: "Smaller awards, usually CAD 1,000 to 5,000, applied after your first semester results." },
  ],

  jobSectors: ["Information technology", "Healthcare and aged care", "Skilled trades", "Finance and accounting", "Logistics and supply chain", "Early childhood education"],
  partTimeWork: { label: "Part-time work", value: "Up to 24 hours per week off campus during term, full time in scheduled breaks", year: "2026", source: "IRCC", verified: false },
  postStudyWork: { label: "Post-study work", value: "Post-Graduation Work Permit of up to 3 years, depending on course length and field of study", year: "2026", source: "IRCC — PGWP eligibility", verified: false },

  cities: [
    { name: "Toronto", body: "The biggest job market and the biggest Bangladeshi community. Rent is the highest in the country, so share accommodation early." },
    { name: "Vancouver", body: "Mild winters and a strong tech sector. Expensive, but you will not face −20°C." },
    { name: "Montreal", body: "The cheapest of the big three. French helps in daily life, though many programs are taught in English." },
    { name: "Calgary", body: "Lower rent, energy and logistics jobs, and a growing student population." },
  ],
  studentLife:
    "Dhaka students usually settle fastest in Toronto and Calgary, where Bangladeshi grocers, mosques and community associations are easy to find. Campuses run orientation, free counselling and student jobs through the career centre. Winter is the hardest adjustment, not the study.",

  faqs: [
    { q: "Can I study in Canada without IELTS?", a: "A small number of colleges accept Duolingo or an internal test. But visa officers assess whether you can cope with the course, and a recognised IELTS or PTE score makes that case far more easily. For Canada we usually advise taking IELTS." },
    { q: "How much bank balance do I need for a Canada study permit?", a: "You need your first year tuition plus funds for living costs, usually held as a GIC. The exact living-cost figure is set by IRCC and changes, so check the current amount with your counselor before you buy the GIC." },
    { q: "What is a PAL and do I need one?", a: "A Provincial Attestation Letter confirms your place counts within the province's study permit cap. Most undergraduate and college applicants need one. Your institution issues it after you pay the deposit." },
    { q: "Is a college diploma worse than a university degree for PR?", a: "No. A two-year public college diploma can qualify you for a three-year post-graduation work permit, and that work experience is what counts for Express Entry. The institution must be a public DLI." },
    { q: "Can my spouse come with me?", a: "Spousal open work permits are now limited to the spouses of students in master's, doctoral and certain professional programs. Check your specific program before you plan on it." },
    { q: "How long does the study permit take from Bangladesh?", a: "Most applications from Dhaka are decided within 6 to 12 weeks after biometrics. Apply at least four months before your intake so a delay does not cost you the semester." },
    { q: "Can I change college after I arrive?", a: "You can, but transferring in your first semester draws attention from IRCC and can affect your post-graduation work permit. Choose carefully before you apply, not after." },
    { q: "What happens if my visa is refused?", a: "You get a refusal letter with reasons, and you can reapply once those reasons are addressed. Most refusals from Bangladesh come down to funds, study plan, or weak ties to home. We review the letter with you and fix the file before reapplying." },
  ],

  hubFacts: [],
};
