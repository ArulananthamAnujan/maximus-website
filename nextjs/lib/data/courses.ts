import type { Course, StudyLevel } from "./types";
import { getCountry } from "./countries";

/**
 * Seed course catalogue.
 *
 * The counseling team adds, edits and expires courses from the admin panel
 * (plan, p.10). This file is the starting set that ships with the build so the
 * Course Finder is never empty, and so search, filters and sorting can be
 * tested without a database connection.
 *
 * Rows are kept compact on purpose: one line per course, expanded by `build()`
 * below. Adding a course is a one-line change.
 */
type Row = [
  name: string,
  university: string,
  city: string,
  countrySlug: string,
  level: StudyLevel,
  subject: string,
  durationMonths: number,
  intakes: string,
  tuition: number,
  currency: string,
  entry: string,
  english: string,
  scholarship: 0 | 1,
];

const rows: Row[] = [
  // ---- Canada ----
  ["Bachelor of Computer Science", "University of Toronto", "Toronto", "study-in-canada", "Bachelor", "Computer Science and IT", 48, "September,January", 45000, "CAD", "HSC with GPA 4.0+ and strong Maths", "IELTS 6.5", 1],
  ["Master of Data Science", "University of British Columbia", "Vancouver", "study-in-canada", "Master's", "Data Science", 24, "September", 38000, "CAD", "Bachelor in a quantitative field, CGPA 3.0+", "IELTS 6.5", 1],
  ["Post-graduate Certificate in Project Management", "Seneca Polytechnic", "Toronto", "study-in-canada", "Diploma", "Business and Management", 12, "September,January,May", 17500, "CAD", "Bachelor degree in any discipline", "IELTS 6.5", 0],
  ["Advanced Diploma in Computer Programming", "Conestoga College", "Kitchener", "study-in-canada", "Diploma", "Computer Science and IT", 36, "September,January", 16800, "CAD", "HSC with Maths", "IELTS 6.0", 0],
  ["Bachelor of Nursing", "University of Alberta", "Edmonton", "study-in-canada", "Bachelor", "Health and Nursing", 48, "September", 34000, "CAD", "HSC Science with Biology and Chemistry", "IELTS 6.5", 1],
  ["Master of Engineering (Mechanical)", "University of Waterloo", "Waterloo", "study-in-canada", "Master's", "Engineering", 24, "September,January", 32000, "CAD", "Bachelor in Mechanical Engineering", "IELTS 6.5", 1],
  ["Diploma in Supply Chain Management", "Humber Polytechnic", "Toronto", "study-in-canada", "Diploma", "Supply Chain and Logistics", 24, "September,January", 16200, "CAD", "HSC in any stream", "IELTS 6.0", 0],
  ["Master of Business Administration", "McGill University", "Montreal", "study-in-canada", "Master's", "Business and Management", 20, "September", 54000, "CAD", "Bachelor degree plus 2 years work experience", "IELTS 7.0", 1],
  ["Diploma in Early Childhood Education", "Seneca Polytechnic", "Toronto", "study-in-canada", "Diploma", "Early Childhood Education", 24, "September,January", 15400, "CAD", "HSC in any stream", "IELTS 6.0", 0],
  ["PhD in Computer Science", "University of Toronto", "Toronto", "study-in-canada", "PhD", "Computer Science and IT", 48, "September", 9000, "CAD", "Master's degree with research output", "IELTS 7.0", 1],

  // ---- South Korea ----
  ["Bachelor of Electrical Engineering", "KAIST", "Daejeon", "study-in-south-korea", "Bachelor", "Electrical and Electronic Engineering", 48, "March,September", 7500000, "KRW", "HSC Science with strong Physics and Maths", "IELTS 5.5", 1],
  ["Master of Computer Science", "Seoul National University", "Seoul", "study-in-south-korea", "Master's", "Computer Science and IT", 24, "March,September", 9000000, "KRW", "Bachelor in CS or related", "IELTS 6.0", 1],
  ["Bachelor of International Business", "Yonsei University", "Seoul", "study-in-south-korea", "Bachelor", "Business and Trade", 48, "March,September", 8500000, "KRW", "HSC with GPA 4.0+", "IELTS 5.5", 1],
  ["Korean Language Program (Level 1-6)", "Korea University", "Seoul", "study-in-south-korea", "Language program", "Korean Language", 12, "March,June,September,December", 6400000, "KRW", "HSC completed", "No English test required", 0],
  ["Master of Mechanical Engineering", "Sungkyunkwan University", "Seoul", "study-in-south-korea", "Master's", "Mechanical Engineering", 24, "March,September", 8800000, "KRW", "Bachelor in Mechanical Engineering", "IELTS 5.5", 1],
  ["Bachelor of Media and Design", "Kyungpook National University", "Daegu", "study-in-south-korea", "Bachelor", "Media and Design", 48, "March,September", 5200000, "KRW", "HSC with portfolio", "IELTS 5.5", 1],
  ["PhD in Semiconductor Engineering", "KAIST", "Daejeon", "study-in-south-korea", "PhD", "Electrical and Electronic Engineering", 48, "March,September", 0, "KRW", "Master's degree with research experience", "IELTS 6.0", 1],

  // ---- Australia ----
  ["Bachelor of Information Technology", "RMIT University", "Melbourne", "study-in-australia", "Bachelor", "Information Technology", 36, "February,July", 42000, "AUD", "HSC with Maths", "IELTS 6.5", 1],
  ["Master of Professional Accounting", "Monash University", "Melbourne", "study-in-australia", "Master's", "Business and Accounting", 24, "February,July", 46000, "AUD", "Bachelor degree in any discipline", "IELTS 6.5", 1],
  ["Bachelor of Nursing", "University of Tasmania", "Hobart", "study-in-australia", "Bachelor", "Nursing and Health", 36, "February,July", 36000, "AUD", "HSC Science with Biology", "IELTS 7.0", 1],
  ["Master of Information Technology", "University of Melbourne", "Melbourne", "study-in-australia", "Master's", "Information Technology", 24, "February,July", 50000, "AUD", "Bachelor in a computing discipline", "IELTS 6.5", 1],
  ["Diploma of Building and Construction", "Central Queensland University", "Rockhampton", "study-in-australia", "Diploma", "Construction Management", 12, "February,July,November", 16500, "AUD", "HSC in any stream", "IELTS 6.0", 0],
  ["Master of Social Work", "University of Sydney", "Sydney", "study-in-australia", "Master's", "Social Work", 24, "February", 48000, "AUD", "Bachelor degree with social science units", "IELTS 7.0", 0],
  ["Bachelor of Engineering (Civil)", "Charles Darwin University", "Darwin", "study-in-australia", "Bachelor", "Engineering", 48, "February,July", 34000, "AUD", "HSC Science with Physics and Maths", "IELTS 6.0", 1],
  ["Master of Early Childhood Education", "Monash University", "Melbourne", "study-in-australia", "Master's", "Early Childhood Education", 24, "February,July", 39000, "AUD", "Bachelor degree in any discipline", "IELTS 7.5", 0],

  // ---- Malaysia ----
  ["Bachelor of Computer Science (Hons)", "Asia Pacific University (APU)", "Kuala Lumpur", "study-in-malaysia", "Bachelor", "Computer Science and IT", 36, "January,May,September", 34000, "MYR", "HSC with Maths", "IELTS 5.5", 1],
  ["Bachelor of Business and Commerce", "Monash University Malaysia", "Subang Jaya", "study-in-malaysia", "Bachelor", "Business and Management", 36, "February,July", 48000, "MYR", "HSC with GPA 4.0+", "IELTS 6.5", 1],
  ["Foundation in Science", "Taylor's University", "Subang Jaya", "study-in-malaysia", "Foundation", "Engineering", 12, "January,March,August", 22000, "MYR", "SSC and HSC first year completed", "IELTS 5.0", 1],
  ["Diploma in Hotel Management", "Taylor's University", "Subang Jaya", "study-in-malaysia", "Diploma", "Hospitality and Tourism", 24, "January,May,September", 29000, "MYR", "HSC in any stream", "IELTS 5.0", 0],
  ["Master of Business Administration", "UCSI University", "Kuala Lumpur", "study-in-malaysia", "Master's", "Business and Management", 18, "January,May,September", 38000, "MYR", "Bachelor degree, work experience preferred", "IELTS 6.0", 1],
  ["Bachelor of Engineering (Electrical and Electronic)", "University of Nottingham Malaysia", "Semenyih", "study-in-malaysia", "Bachelor", "Engineering", 48, "February,September", 46000, "MYR", "HSC Science with Physics and Maths", "IELTS 6.0", 1],
  ["Bachelor of Mass Communication", "UCSI University", "Kuala Lumpur", "study-in-malaysia", "Bachelor", "Mass Communication", 36, "January,May,September", 28000, "MYR", "HSC in any stream", "IELTS 5.5", 0],

  // ---- New Zealand ----
  ["Master of Information Technology", "University of Auckland", "Auckland", "study-in-new-zealand", "Master's", "Information Technology", 18, "February,July", 42000, "NZD", "Bachelor in computing or related", "IELTS 6.5", 1],
  ["Bachelor of Construction", "Massey University", "Palmerston North", "study-in-new-zealand", "Bachelor", "Construction", 36, "February,July", 32000, "NZD", "HSC with Maths", "IELTS 6.0", 1],
  ["Master of Applied Finance", "Victoria University of Wellington", "Wellington", "study-in-new-zealand", "Master's", "Business and Management", 18, "February,July", 40000, "NZD", "Bachelor degree with quantitative units", "IELTS 6.5", 0],
  ["Bachelor of Engineering (Hons) Civil", "University of Canterbury", "Christchurch", "study-in-new-zealand", "Bachelor", "Engineering", 48, "February", 43000, "NZD", "HSC Science with Physics and Maths", "IELTS 6.0", 1],
  ["Postgraduate Diploma in Nursing", "Auckland University of Technology", "Auckland", "study-in-new-zealand", "Diploma", "Nursing and Health", 12, "February,July", 29000, "NZD", "Bachelor of Nursing", "IELTS 7.0", 0],
  ["PhD in Agricultural Science", "University of Otago", "Dunedin", "study-in-new-zealand", "PhD", "Agriculture and Food Science", 36, "February,July", 8500, "NZD", "Master's degree with research", "IELTS 6.5", 1],

  // ---- UK ----
  ["MSc Computer Science", "University of Manchester", "Manchester", "study-in-uk", "Master's", "Computer Science and IT", 12, "September,January", 29000, "GBP", "Bachelor in a computing discipline, 2:2 or above", "IELTS 6.5", 1],
  ["MSc Public Health", "University of Glasgow", "Glasgow", "study-in-uk", "Master's", "Public Health", 12, "September,January", 26000, "GBP", "Bachelor in health or life sciences", "IELTS 6.5", 1],
  ["MBA", "Coventry University", "Coventry", "study-in-uk", "Master's", "Business and Management", 12, "September,January,May", 18500, "GBP", "Bachelor degree with 2 years work experience", "IELTS 6.5", 1],
  ["BSc (Hons) Business and Finance", "University of Hertfordshire", "Hatfield", "study-in-uk", "Bachelor", "Accounting and Finance", 36, "September,January", 16500, "GBP", "HSC with GPA 3.5+", "IELTS 6.0", 1],
  ["MSc Data Science", "Teesside University", "Middlesbrough", "study-in-uk", "Master's", "Data Science", 12, "September,January,May", 17000, "GBP", "Bachelor in a numerate discipline", "IELTS 6.0", 1],
  ["International Foundation Year (Engineering)", "Coventry University", "Coventry", "study-in-uk", "Foundation", "Engineering", 12, "September,January", 14500, "GBP", "HSC completed", "IELTS 5.5", 0],
  ["LLM International Law", "University of Manchester", "Manchester", "study-in-uk", "Master's", "Law", 12, "September", 27500, "GBP", "LLB or equivalent", "IELTS 7.0", 0],
  ["BSc (Hons) Nursing (Adult)", "University of Hertfordshire", "Hatfield", "study-in-uk", "Bachelor", "Nursing", 36, "September", 16800, "GBP", "HSC Science with Biology", "IELTS 7.0", 0],

  // ---- Germany ----
  ["MSc Mechanical Engineering", "RWTH Aachen University", "Aachen", "study-in-germany", "Master's", "Mechanical Engineering", 24, "October,April", 0, "EUR", "Bachelor in Mechanical Engineering with strong Maths", "IELTS 6.5", 1],
  ["MSc Computer Science", "Technical University of Munich", "Munich", "study-in-germany", "Master's", "Computer Science", 24, "October", 0, "EUR", "Bachelor in Computer Science, strong grades", "IELTS 6.5", 1],
  ["BSc International Business", "Hochschule Rhein-Waal", "Kleve", "study-in-germany", "Bachelor", "Business Administration", 36, "October,April", 0, "EUR", "HSC plus Studienkolleg or equivalent", "IELTS 6.0", 0],
  ["MSc Renewable Energy Systems", "University of Stuttgart", "Stuttgart", "study-in-germany", "Master's", "Renewable Energy", 24, "October", 0, "EUR", "Bachelor in Engineering or Physics", "IELTS 6.5", 1],
  ["MSc Data Engineering", "Technical University of Berlin", "Berlin", "study-in-germany", "Master's", "Data Science", 24, "October,April", 0, "EUR", "Bachelor in a computing or mathematics discipline", "IELTS 6.5", 1],

  // ---- Netherlands ----
  ["MSc Computer Science", "Delft University of Technology", "Delft", "study-in-netherlands", "Master's", "Computer Science and AI", 24, "September", 20000, "EUR", "Bachelor in Computer Science with strong Maths", "IELTS 6.5", 1],
  ["MSc Supply Chain Management", "Hanze University of Applied Sciences", "Groningen", "study-in-netherlands", "Master's", "Logistics and Supply Chain", 12, "September,February", 13500, "EUR", "Bachelor degree in business or engineering", "IELTS 6.5", 1],
  ["BSc International Business Administration", "University of Amsterdam", "Amsterdam", "study-in-netherlands", "Bachelor", "Business and International Management", 36, "September", 12500, "EUR", "HSC with Maths, GPA 4.0+", "IELTS 6.5", 1],
  ["MSc Food Technology", "Wageningen University", "Wageningen", "study-in-netherlands", "Master's", "Agriculture and Food Technology", 24, "September,February", 19500, "EUR", "Bachelor in food science or chemistry", "IELTS 6.5", 1],
  ["MSc Data Science and Entrepreneurship", "Eindhoven University of Technology", "Eindhoven", "study-in-netherlands", "Master's", "Data Science", 24, "September", 21000, "EUR", "Bachelor in a quantitative discipline", "IELTS 6.5", 1],

  // ---- Finland ----
  ["Master of Science in Software Engineering", "Aalto University", "Espoo", "study-in-finland", "Master's", "Software Engineering", 24, "August", 15000, "EUR", "Bachelor in Computer Science or Engineering", "IELTS 6.5", 1],
  ["Bachelor of Business Administration", "LAB University of Applied Sciences", "Lahti", "study-in-finland", "Bachelor", "Business and International Trade", 42, "August,January", 9500, "EUR", "HSC plus entrance examination", "IELTS 6.0", 1],
  ["Master of Data Science", "University of Helsinki", "Helsinki", "study-in-finland", "Master's", "Data Science", 24, "August", 15000, "EUR", "Bachelor in a quantitative discipline", "IELTS 6.5", 1],
  ["Bachelor of Nursing", "LAB University of Applied Sciences", "Lahti", "study-in-finland", "Bachelor", "Nursing", 42, "August", 9500, "EUR", "HSC Science plus entrance examination", "IELTS 6.0", 1],
  ["Master of Environmental Engineering", "Tampere University", "Tampere", "study-in-finland", "Master's", "Environmental Engineering", 24, "August", 12000, "EUR", "Bachelor in Engineering or Environmental Science", "IELTS 6.5", 1],

  // ---- Norway ----
  ["MSc Marine Technology", "NTNU", "Trondheim", "study-in-norway", "Master's", "Marine and Offshore Engineering", 24, "August", 220000, "NOK", "Bachelor in Marine or Mechanical Engineering", "IELTS 6.5", 1],
  ["MSc Renewable Energy", "University of Stavanger", "Stavanger", "study-in-norway", "Master's", "Renewable Energy", 24, "August", 180000, "NOK", "Bachelor in Engineering or Physics", "IELTS 6.5", 1],
  ["MSc Informatics", "University of Oslo", "Oslo", "study-in-norway", "Master's", "Computer Science", 24, "August", 200000, "NOK", "Bachelor in Informatics or Computer Science", "IELTS 6.5", 1],
  ["MSc Environmental Science", "University of Bergen", "Bergen", "study-in-norway", "Master's", "Environmental Science", 24, "August", 175000, "NOK", "Bachelor in a natural science", "IELTS 6.5", 0],

  // ---- Lithuania ----
  ["BSc Informatics Engineering", "Kaunas University of Technology", "Kaunas", "study-in-lithuania", "Bachelor", "Information Technology", 48, "September,February", 4200, "EUR", "HSC with Maths", "IELTS 5.5", 1],
  ["MSc Business Management", "Vytautas Magnus University", "Kaunas", "study-in-lithuania", "Master's", "Business and Management", 18, "September,February", 4800, "EUR", "Bachelor degree in any discipline", "IELTS 6.0", 1],
  ["BSc Aviation Engineering", "Vilnius Gediminas Technical University", "Vilnius", "study-in-lithuania", "Bachelor", "Aviation and Aeronautics", 48, "September", 5400, "EUR", "HSC Science with Physics and Maths", "IELTS 5.5", 0],
  ["MD Medicine", "Lithuanian University of Health Sciences", "Kaunas", "study-in-lithuania", "Bachelor", "Medicine", 72, "September", 13500, "EUR", "HSC Science with Biology and Chemistry, entrance test", "IELTS 6.0", 0],
  ["MSc Finance", "Vilnius University", "Vilnius", "study-in-lithuania", "Master's", "Finance", 18, "September", 5200, "EUR", "Bachelor in economics, finance or business", "IELTS 6.0", 1],

  // ---- Hungary ----
  ["MD General Medicine", "University of Debrecen", "Debrecen", "study-in-hungary", "Bachelor", "Medicine and Dentistry", 72, "September", 17500, "EUR", "HSC Science with Biology and Chemistry, entrance exam", "IELTS 6.0", 1],
  ["BSc Computer Science", "Eötvös Loránd University (ELTE)", "Budapest", "study-in-hungary", "Bachelor", "Computer Science", 36, "September", 5500, "EUR", "HSC with strong Maths", "IELTS 5.5", 1],
  ["MSc Civil Engineering", "Budapest University of Technology and Economics", "Budapest", "study-in-hungary", "Master's", "Civil Engineering", 24, "September,February", 6500, "EUR", "Bachelor in Civil Engineering", "IELTS 6.0", 1],
  ["BSc Business Administration", "University of Szeged", "Szeged", "study-in-hungary", "Bachelor", "Business and Economics", 36, "September", 4800, "EUR", "HSC in any stream", "IELTS 5.5", 1],
  ["DMD Dentistry", "Semmelweis University", "Budapest", "study-in-hungary", "Bachelor", "Medicine and Dentistry", 60, "September", 18500, "EUR", "HSC Science with Biology and Chemistry, entrance exam", "IELTS 6.0", 0],

  // ---- Romania ----
  ["MD General Medicine", "Carol Davila University of Medicine and Pharmacy", "Bucharest", "study-in-romania", "Bachelor", "Medicine and Dentistry", 72, "October", 8000, "EUR", "HSC Science with Biology and Chemistry", "IELTS 6.0", 0],
  ["BSc Computer Science", "Politehnica University of Bucharest", "Bucharest", "study-in-romania", "Bachelor", "Computer Science and IT", 48, "October", 3200, "EUR", "HSC with Maths", "IELTS 5.5", 1],
  ["MSc Civil Engineering", "Politehnica University of Bucharest", "Bucharest", "study-in-romania", "Master's", "Civil Engineering", 24, "October,February", 3600, "EUR", "Bachelor in Civil Engineering", "IELTS 5.5", 1],
  ["BSc Business Administration", "Babeș-Bolyai University", "Cluj-Napoca", "study-in-romania", "Bachelor", "Business Administration", 36, "October", 2800, "EUR", "HSC in any stream", "IELTS 5.5", 1],
  ["DVM Veterinary Medicine", "Babeș-Bolyai University", "Cluj-Napoca", "study-in-romania", "Bachelor", "Veterinary Medicine", 72, "October", 5500, "EUR", "HSC Science with Biology and Chemistry", "IELTS 5.5", 0],
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function build(row: Row): Course {
  const [
    name, university, city, countrySlug, level, subject,
    durationMonths, intakes, tuitionPerYear, currency, entryRequirement,
    english, scholarship,
  ] = row;

  const country = getCountry(countrySlug);
  const years = Math.round((durationMonths / 12) * 10) / 10;
  const lengthText =
    durationMonths < 12
      ? `${durationMonths} months`
      : `${years} ${years === 1 ? "year" : "years"}`;

  return {
    slug: slugify(`${name}-${university}`),
    name,
    university,
    city,
    countrySlug,
    level,
    subject,
    durationMonths,
    intakeMonths: intakes.split(","),
    tuitionPerYear,
    currency,
    tuitionYear: "2026",
    entryRequirement,
    englishTest: english === "No English test required" ? [] : [english],
    scholarshipAvailable: scholarship === 1,
    overview: `${name} at ${university} runs for ${lengthText} in ${city}, ${
      country?.theName ?? country?.name ?? ""
    }. Entry is based on ${entryRequirement.toLowerCase()}. Intakes: ${intakes
      .split(",")
      .join(", ")}.`,
  };
}

export const courses: Course[] = rows.map(build);

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export const subjects: string[] = Array.from(
  new Set(courses.map((c) => c.subject)),
).sort();

export const intakeMonths: string[] = Array.from(
  new Set(courses.flatMap((c) => c.intakeMonths)),
);

/**
 * Tuition in a single comparable currency so "low to high" sorting works
 * across destinations. Indicative rates only — the displayed figure always
 * stays in the course's own currency.
 */
const RATE_TO_AUD: Record<string, number> = {
  AUD: 1, CAD: 1.1, NZD: 0.92, GBP: 1.95, EUR: 1.65, MYR: 0.35, KRW: 0.0011,
};

export function tuitionInAud(course: Course): number {
  return course.tuitionPerYear * (RATE_TO_AUD[course.currency] ?? 1);
}

export function formatTuition(course: Course): string {
  if (course.tuitionPerYear === 0) return "No tuition fee";
  return `${course.currency} ${course.tuitionPerYear.toLocaleString("en-US")} per year`;
}
