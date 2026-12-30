import type { Post } from "./types";

/**
 * Blog posts follow the template on plan p.16: H1 question, author and
 * reviewer line, a 40–60 word quick answer box for AEO, H2 sections that each
 * answer one sub-question, a counselor tip, FAQs with schema, and sources.
 */
export const posts: Post[] = [
  {
    slug: "how-much-money-needed-canada-study-permit-bangladesh",
    title: "How Much Money Do You Need for a Canada Study Permit from Bangladesh?",
    kind: "guide",
    published: "2026-11-18",
    updated: "2026-12-20",
    authorSlug: "counselor-canada",
    reviewerSlug: "counselor-canada",
    countrySlug: "study-in-canada",
    excerpt:
      "What IRCC actually asks for, how the GIC works, and the three mistakes that cost Bangladeshi students their study permit.",
    quickAnswer:
      "You need your first year tuition plus living costs for one year, usually held as a Guaranteed Investment Certificate. IRCC sets the living-cost figure and updates it, so confirm the current amount before you buy the GIC. Funds must be traceable and must not appear suddenly.",
    sections: [
      {
        heading: "What IRCC asks you to show",
        body: [
          "Two things: that your first year tuition is paid or can be paid, and that you can cover one year of living costs. Outside Quebec, the living-cost part is normally shown through a Guaranteed Investment Certificate from an approved bank.",
          "The living-cost figure is set by IRCC and has been raised more than once. Do not use a number you read on a forum. Check the current figure on the IRCC site, or ask your counselor, before you transfer anything.",
        ],
      },
      {
        heading: "How the GIC works",
        body: [
          "You transfer the full amount to a Canadian bank before you apply. The bank issues a certificate confirming it holds the money. After you arrive, the bank releases part of it immediately and the rest in monthly instalments over the year.",
          "It is your money throughout. The GIC exists so a visa officer can see you will not run out in your first months.",
        ],
      },
      {
        heading: "Where the money can come from",
        body: [
          "Your own account, your parents', or a close relative acting as sponsor. What matters is that the officer can follow the money. A balance that appears three days before you apply raises the obvious question.",
          "If your sponsor sells land or receives a gift, keep the deed, the receipt and the bank record. The explanation needs documents, not a letter saying it happened.",
        ],
      },
      {
        heading: "Three mistakes that cause refusals",
        body: [
          "First, a sudden large deposit with no history behind it. Build the balance over months, not days.",
          "Second, funds that cover tuition but leave nothing for living costs, or the other way around. Both are required.",
          "Third, a study plan that does not match the money. If you are applying for a programme that costs more than your documented funds can support across its full length, the officer will say so.",
        ],
      },
    ],
    tip: "Start building the bank statement at least six months before you plan to apply. Counselors can fix a weak statement of purpose in a week. Nobody can fix six months of missing transaction history.",
    faqs: [
      { q: "Is the GIC refundable if my visa is refused?", a: "Yes. Approved banks return the funds if your study permit is refused, subject to their own process and any administration fee. Keep the refusal letter, as the bank will ask for it." },
      { q: "Do I need a GIC if I apply to a Quebec institution?", a: "Quebec has its own process, including the CAQ, and the financial evidence differs. Ask your counselor about the Quebec requirement specifically." },
      { q: "Can I show a fixed deposit instead of a GIC?", a: "A GIC is the route most Bangladeshi applicants use and the one visa officers expect. Other evidence can be submitted, but it carries more risk." },
    ],
    sources: [
      { label: "IRCC — Study permit: Get the right documents", url: "https://www.canada.ca/en/immigration-refugees-citizenship.html" },
    ],
  },
  {
    slug: "uk-28-day-rule-explained",
    title: "The UK 28-Day Bank Statement Rule, Explained Simply",
    kind: "guide",
    published: "2026-12-02",
    updated: "2026-12-02",
    authorSlug: "counselor-uk",
    reviewerSlug: "counselor-uk",
    countrySlug: "study-in-uk",
    excerpt:
      "The single rule that refuses more Bangladeshi UK applications than any other, and exactly how to satisfy it.",
    quickAnswer:
      "Your maintenance funds must sit in an acceptable account for 28 consecutive days, and the closing balance must be dated within 31 days of the day you apply. The balance must not drop below the required amount on any day in that window, not even once.",
    sections: [
      {
        heading: "What the 28 days actually means",
        body: [
          "Pick any 28 consecutive days. On every single one of those days, the account must hold at least the required amount. One dip on day 19, even for a few hours, resets the clock.",
          "The statement you submit must end no more than 31 days before you apply. So the window is narrow: wait too long after the 28 days and the statement goes stale.",
        ],
      },
      {
        heading: "How much you need",
        body: [
          "Your first year tuition, minus any deposit you have already paid, plus living costs for nine months at the rate the Home Office sets. London has a higher rate than the rest of the UK.",
          "The rates are reviewed, so take the current figure from the Home Office guidance rather than from last year's checklist.",
        ],
      },
      {
        heading: "Whose account it can be",
        body: [
          "Your own, or your parent's. If it is your parent's, you need your birth certificate showing the relationship and a letter from the parent giving consent.",
          "An uncle's or a cousin's account does not work for the Student route. This surprises many Sylhet applicants whose sponsor is a relative abroad, so check early.",
        ],
      },
    ],
    tip: "Open the account and fund it a full two months before you intend to apply. That gives you 28 clean days plus room to recover if a transaction slips through.",
    faqs: [
      { q: "Can I use a fixed deposit for the UK maintenance requirement?", a: "The account must allow you to access the funds. Some fixed deposits qualify and some do not, depending on the terms. Have your counselor check the account type before you rely on it." },
      { q: "What if the balance dropped by a small amount for one day?", a: "The requirement is strict. If the balance fell below the required level on any day in the 28, you need a fresh 28-day period." },
      { q: "Does the money have to be in Bangladeshi Taka?", a: "No, but the statement must be converted at the official rate on the date of the closing balance, and a foreign currency account must still meet the full amount." },
    ],
    sources: [
      { label: "UK Home Office — Student route guidance", url: "https://www.gov.uk/student-visa" },
    ],
  },
  {
    slug: "study-in-europe-without-ielts",
    title: "Can You Study in Europe Without IELTS from Bangladesh?",
    kind: "guide",
    published: "2026-12-10",
    updated: "2026-12-10",
    authorSlug: "counselor-uk",
    reviewerSlug: "counselor-uk",
    countrySlug: "study-in-europe",
    excerpt:
      "Which European universities accept a Medium of Instruction letter, where it will not work, and what it costs you later.",
    quickAnswer:
      "Some universities in Romania, Lithuania and Hungary accept a Medium of Instruction letter or their own online test instead of IELTS. Germany, the Netherlands, Finland and Norway almost always require a recognised test. Skipping IELTS narrows your choices and can weaken the visa file.",
    sections: [
      {
        heading: "Where it genuinely works",
        body: [
          "Several Romanian, Lithuanian and Hungarian universities accept a Medium of Instruction certificate from your previous institution, or run a short online English interview instead.",
          "Get the acceptance in writing from the admissions office before you commit. A policy stated on a third-party website is not an acceptance.",
        ],
      },
      {
        heading: "Where it does not",
        body: [
          "Germany, the Netherlands, Finland and Norway expect IELTS, TOEFL or an equivalent for English-taught programmes. A few make exceptions for applicants from fully English-medium universities, but it is an exception, not a route.",
        ],
      },
      {
        heading: "What it costs you later",
        body: [
          "Two things. First, your shortlist shrinks to the universities that allow it, which may not include the programme you actually want. Second, a visa officer assessing whether you can cope with the course has one less piece of evidence to work with.",
          "An IELTS attempt costs far less than a lost intake. For most students the test is the cheaper decision.",
        ],
      },
    ],
    tip: "If you are set on skipping IELTS, apply to three universities that accept MOI rather than one. Admission policies change between intakes, and a written acceptance from last year is not a guarantee for this one.",
    faqs: [
      { q: "Is a Medium of Instruction letter the same as an English certificate?", a: "No. It is a letter from your previous institution confirming the language of instruction was English. Whether it is accepted is entirely up to the receiving university." },
      { q: "Which European country is easiest without IELTS?", a: "Romania and Lithuania have the widest acceptance, but it varies by university and by programme. Check each one in writing." },
      { q: "Will skipping IELTS affect my visa?", a: "It can. The embassy assesses whether you can follow the course. A recognised test score is the clearest evidence available." },
    ],
    sources: [
      { label: "Study in Lithuania — admission requirements", url: "https://www.studyinlithuania.lt/" },
    ],
  },
  {
    slug: "september-2027-intake-deadlines",
    title: "September 2027 Intake: Deadlines You Should Already Be Working To",
    kind: "news",
    published: "2026-12-22",
    updated: "2026-12-22",
    authorSlug: "migration-agent",
    reviewerSlug: "counselor-canada",
    excerpt:
      "A month-by-month timeline for the September 2027 intake across Canada, the UK, Australia and Europe.",
    quickAnswer:
      "For a September 2027 start, book IELTS by February, apply to universities between February and May, and have your financial documents in place by April. Germany and Finland have fixed earlier deadlines in January and July respectively, with no extensions.",
    sections: [
      {
        heading: "January to February",
        body: [
          "Sit IELTS or PTE. Finland's main application round opens in January and closes within weeks, so Finland applicants work to that date, not to the general timeline.",
          "Begin building the bank statement. This is the month that matters most for the UK 28-day rule later.",
        ],
      },
      {
        heading: "March to May",
        body: [
          "Submit university applications for Canada, the UK and Australia. The Netherlands closes most non-EU applications on 1 April or 1 May. Romania applicants should start now because the ministry Letter of Acceptance takes six to twelve weeks.",
        ],
      },
      {
        heading: "June to July",
        body: [
          "Accept offers and pay deposits. Germany's main deadline is 15 July and embassy appointment slots in Dhaka are booked months ahead, so book the appointment the day you are admitted.",
        ],
      },
      {
        heading: "July to August",
        body: [
          "Submit visa applications, complete medicals and biometrics, and attend the pre-departure briefing. Processing is slowest in these months because everyone applies at once.",
        ],
      },
    ],
    tip: "Work backwards from the visa, not forwards from today. Pick your intake, subtract twelve weeks for the visa and eight for admission, and that is the week your documents must be ready.",
    faqs: [
      { q: "Is it too late to apply for September 2027?", a: "No, if you start now. It becomes difficult after May for Europe and after June for Canada and the UK." },
      { q: "Which deadline is the most unforgiving?", a: "Finland's January application round and the German embassy appointment queue. Neither can be extended once missed." },
    ],
    sources: [
      { label: "Studyinfo.fi — application periods", url: "https://studyinfo.fi/" },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export const postsByDate = [...posts].sort((a, b) => (a.updated < b.updated ? 1 : -1));
