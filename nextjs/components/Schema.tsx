import { SITE_URL, brand, contact, accreditations } from "@/lib/site";
import type { Course, MxEvent, Office, Post, Faq } from "@/lib/data/types";

/** Renders a JSON-LD block. Next streams it inline in the page body. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is escaped for the <script> context below.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/* Organization + WebSite — every page (plan, p.13). */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: brand.name,
    legalName: brand.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    foundingDate: brand.since,
    email: contact.email,
    telephone: contact.phone,
    sameAs: Object.values(contact.social),
    hasCredential: accreditations.map((a) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Accreditation",
      name: a.name,
    })),
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: brand.name,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/find-a-course?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function webPageSchema({
  path, title, description,
}: { path: string; title: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

export function localBusinessSchema(office: Office) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/offices/${office.slug}#localbusiness`,
    name: office.name,
    url: `${SITE_URL}/offices/${office.slug}`,
    telephone: office.phone,
    email: office.email,
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      postalCode: office.postcode,
      addressCountry: "BD",
    },
    geo: { "@type": "GeoCoordinates", latitude: office.geo.lat, longitude: office.geo.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
  };
}

export function courseSchema(course: Course, countryName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.overview,
    url: `${SITE_URL}/find-a-course/${course.slug}`,
    provider: { "@type": "CollegeOrUniversity", name: course.university },
    educationalLevel: course.level,
    inLanguage: "en",
    hasCourseInstance: course.intakeMonths.map((m) => ({
      "@type": "CourseInstance",
      courseMode: "full-time",
      location: { "@type": "Place", name: `${course.city}, ${countryName}` },
      courseSchedule: { "@type": "Schedule", startDate: m },
    })),
  };
}

export function eventSchema(ev: MxEvent) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: ev.title,
    startDate: ev.date,
    endDate: ev.endDate ?? ev.date,
    eventAttendanceMode:
      ev.city === "Online"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    description: ev.summary,
    url: `${SITE_URL}/events#${ev.slug}`,
    location:
      ev.city === "Online"
        ? { "@type": "VirtualLocation", url: `${SITE_URL}/events#${ev.slug}` }
        : { "@type": "Place", name: ev.venue, address: { "@type": "PostalAddress", addressLocality: ev.city, addressCountry: "BD" } },
    organizer: { "@id": `${SITE_URL}/#organization` },
  };
}

export function articleSchema(post: Post, authorName: string, reviewerName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.published,
    dateModified: post.updated,
    author: { "@type": "Person", name: authorName },
    reviewedBy: { "@type": "Person", name: reviewerName },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
  };
}

export function newsArticleSchema(item: {
  title: string; date: string; summary: string; url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    datePublished: item.date,
    description: item.summary,
    url: item.url,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}
