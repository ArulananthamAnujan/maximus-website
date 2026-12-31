import { countries } from "./data/countries";
/**
 * Single source of truth for brand facts, navigation and contact details.
 * Everything that appears in more than one place lives here so a change
 * is made once (plan, p.3 "use across the site").
 */

export const SITE_URL = "https://maximuseducation.com.au";

export const brand = {
  name: "Maximus Education & Migration",
  shortName: "Maximus",
  legalName: "Maximus Education & Migration",
  since: "2014",
  yearsLabel: "12 Years of Success",
  visaSuccess: "3,100",
  visaSuccessLabel: "3,100 Visa Success",
  /** Read from the data, so it cannot drift from the country pages again. */
  destinationsCount: countries.length,
  tagline: "Course selection to visa, under one roof.",
  domain: "maximuseducation.com.au",
} as const;

/** Stat counters — home page, trust bar, About, office pages. */
export const brandStats = [
  { value: "2014", label: "Serving students since" },
  { value: "12", label: "Years of success" },
  { value: "3,100", label: "Visa successes" },
  { value: String(countries.length), label: "Study destinations" },
];

/** Accreditation badges — home stats row, country trust bar, About, footer. */
export const accreditations = [
  { short: "FADCAB", name: "FADCAB" },
  { short: "ASIC", name: "Australian Securities & Investments Commission" },
  { short: "QEAC", name: "QEAC Australia" },
  { short: "ISANA", name: "ISANA" },
  { short: "MARA", name: "Registered Migration Agent" },
];

export const contact = {
  phone: "+880 1700 000000",
  phoneHref: "+8801700000000",
  whatsapp: "+880 1700 000000",
  whatsappHref: "8801700000000",
  email: "info@maximuseducation.com.au",
  pressEmail: "press@maximuseducation.com.au",
  hours: "Saturday to Thursday, 10:00am – 7:00pm. Closed Friday.",
  hoursShort: "Open 6 days",
  social: {
    facebook: "https://www.facebook.com/maximuseducation",
    youtube: "https://www.youtube.com/@maximuseducation",
    linkedin: "https://www.linkedin.com/company/maximuseducation",
    instagram: "https://www.instagram.com/maximuseducation",
  },
};

/** Header: 5 items only (plan, p.4). */
export const countryMenu = [
  { label: "Canada", href: "/study-in-canada" },
  { label: "South Korea", href: "/study-in-south-korea" },
  { label: "Study in Europe", href: "/study-in-europe" },
  { label: "Australia", href: "/study-in-australia" },
  { label: "Malaysia", href: "/study-in-malaysia" },
  { label: "New Zealand", href: "/study-in-new-zealand" },
  { label: "UK", href: "/study-in-uk" },
];

export const headerNav = [
  { label: "Home", href: "/" },
  { label: "Country", href: "/study-abroad", dropdown: countryMenu },
  { label: "Service", href: "/services" },
  { label: "About", href: "/about" },
];

export const footerNav: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Study Destinations",
    links: [
      { label: "All Destinations", href: "/study-abroad" },
      { label: "Canada", href: "/study-in-canada" },
      { label: "South Korea", href: "/study-in-south-korea" },
      { label: "Australia", href: "/study-in-australia" },
      { label: "Malaysia", href: "/study-in-malaysia" },
      { label: "New Zealand", href: "/study-in-new-zealand" },
      { label: "UK", href: "/study-in-uk" },
    ],
  },
  {
    heading: "Study in Europe",
    links: [
      { label: "Study in Europe", href: "/study-in-europe" },
      { label: "Norway", href: "/study-in-norway" },
      { label: "Finland", href: "/study-in-finland" },
      { label: "Germany", href: "/study-in-germany" },
      { label: "Lithuania", href: "/study-in-lithuania" },
      { label: "Hungary", href: "/study-in-hungary" },
      { label: "Romania", href: "/study-in-romania" },
      { label: "Netherlands", href: "/study-in-netherlands" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Course Finder", href: "/find-a-course" },
      { label: "Scholarships", href: "/scholarships" },
      { label: "Events", href: "/events" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Maximus in Media & Press", href: "/media" },
      { label: "Blog / News", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Our Offices", href: "/offices" },
      { label: "Contact Us", href: "/contact" },
      { label: "Book Counseling", href: "/book-counseling" },
      { label: "Free Assessment", href: "/free-assessment" },
    ],
  },
];
