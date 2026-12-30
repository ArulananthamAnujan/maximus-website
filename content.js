// lib/data/offices.ts
var offices = [
  {
    slug: "banani-dhaka",
    placeholder: true,
    area: "Banani",
    name: "Maximus Education & Migration \u2014 Banani (Head Office)",
    address: "House 7, Road 11, Banani",
    city: "Dhaka",
    postcode: "1213",
    phone: "+880 1700 000001",
    email: "banani@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am \u2013 7:00pm. Closed Friday.",
    mapQuery: "Banani, Dhaka, Bangladesh",
    geo: { lat: 23.7937, lng: 90.4066 },
    intro: "Our head office in Banani handles applications for every destination we work with, and all registered migration agent matters. Walk in or book a slot \u2014 a counselor sits with you for 45 minutes, goes through your results, and tells you honestly what you can and cannot get.",
    team: [
      { name: "Counselor name", role: "Senior Counselor", countries: "Canada, UK" },
      { name: "Counselor name", role: "Counselor", countries: "Australia, New Zealand" },
      { name: "Counselor name", role: "Visa Officer", countries: "All destinations" }
    ],
    strengths: [
      "Serving students since 2014",
      "3,100 visa successes across 13 destinations",
      "Registered Migration Agent on site",
      "FADCAB, ASIC, QEAC Australia and ISANA accredited"
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "No, you can walk in during office hours. Booking a slot means a counselor is free the moment you arrive, which saves you waiting on a busy Saturday." },
      { q: "What should I bring to the first session?", a: "Your academic transcripts and certificates, your passport if you have one, and your IELTS or PTE result if you have sat it. If you have none of those yet, come anyway \u2014 the first session is about planning." },
      { q: "Is the counseling free?", a: "Yes. Counseling, course selection and admission support are free. You pay the university and the government fees directly, never to us." },
      { q: "Can my parents join the session?", a: "Yes, and we encourage it. Most of the financial questions are theirs, and it saves a second conversation at home." }
    ]
  },
  {
    slug: "dhanmondi-dhaka",
    placeholder: true,
    area: "Dhanmondi",
    name: "Maximus Education & Migration \u2014 Dhanmondi",
    address: "House 00, Road 27, Dhanmondi",
    city: "Dhaka",
    postcode: "1209",
    phone: "+880 1700 000002",
    email: "dhanmondi@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am \u2013 7:00pm. Closed Friday.",
    mapQuery: "Dhanmondi, Dhaka, Bangladesh",
    geo: { lat: 23.7465, lng: 90.376 },
    intro: "Our Dhanmondi office is the closest to most of the city's private universities and colleges. Students usually come here between classes, so evening slots fill first.",
    team: [
      { name: "Counselor name", role: "Branch Manager", countries: "Canada, Europe" },
      { name: "Counselor name", role: "Counselor", countries: "Malaysia, South Korea" }
    ],
    strengths: [
      "Serving students since 2014",
      "Close to Dhanmondi and Mohammadpur campuses",
      "Evening appointments available",
      "Full document and visa file preparation"
    ],
    faqs: [
      { q: "Do you open in the evening?", a: "Yes, until 7:00pm six days a week. Evening slots are the busiest, so book ahead if you can only come after class." },
      { q: "Which destinations does this office handle?", a: "All seven. Specialist counselors for Canada, Europe, Malaysia and South Korea sit here, and Australia files are reviewed with the Banani team." },
      { q: "Can I submit documents here for a file started at another branch?", a: "Yes. Your file is shared across offices, so you can hand documents to whichever branch is convenient." }
    ]
  },
  {
    slug: "chattogram",
    placeholder: true,
    area: "Chattogram",
    name: "Maximus Education & Migration \u2014 Chattogram",
    address: "Level 0, GEC Circle",
    city: "Chattogram",
    postcode: "4000",
    phone: "+880 1700 000003",
    email: "chattogram@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am \u2013 7:00pm. Closed Friday.",
    mapQuery: "GEC Circle, Chattogram, Bangladesh",
    geo: { lat: 22.36, lng: 91.8215 },
    intro: "Our Chattogram office means you do not have to travel to Dhaka to start an application. Document collection, counseling and visa file preparation all happen here, and interviews with university representatives are arranged on site.",
    team: [
      { name: "Counselor name", role: "Branch Manager", countries: "All destinations" },
      { name: "Counselor name", role: "Counselor", countries: "UK, Malaysia" }
    ],
    strengths: [
      "The full application handled locally, no Dhaka trip needed",
      "Serving students since 2014",
      "Regular university representative visits",
      "Pre-departure briefing before every intake"
    ],
    faqs: [
      { q: "Do I have to go to Dhaka at any point?", a: "Only for biometrics, the medical and the visa centre appointment, which are all in Dhaka for most destinations. Everything else is handled here." },
      { q: "Do university representatives visit Chattogram?", a: "Yes, several times each intake. We tell you in advance so you can meet them and sometimes get a spot assessment on the day." },
      { q: "Can I start here and finish at the Dhaka office?", a: "Yes, your file moves with you." }
    ]
  },
  {
    slug: "sylhet",
    placeholder: true,
    area: "Sylhet",
    name: "Maximus Education & Migration \u2014 Sylhet",
    address: "Level 0, Zindabazar",
    city: "Sylhet",
    postcode: "3100",
    phone: "+880 1700 000004",
    email: "sylhet@maximuseducation.com.au",
    hours: "Saturday to Thursday, 10:00am \u2013 7:00pm. Closed Friday.",
    mapQuery: "Zindabazar, Sylhet, Bangladesh",
    geo: { lat: 24.8949, lng: 91.8687 },
    intro: "Sylhet sends more students to the UK than any other division, and this office is built around that. UK admission, financial documents and the 28-day maintenance rule are what our counselors here handle every day.",
    team: [
      { name: "Counselor name", role: "Branch Manager", countries: "UK, Canada" },
      { name: "Counselor name", role: "Counselor", countries: "Europe, Australia" }
    ],
    strengths: [
      "UK applications are the daily work of this office",
      "Serving students since 2014",
      "Financial document review before you submit",
      "Family and dependant guidance where it applies"
    ],
    faqs: [
      { q: "Do you specialise in UK applications?", a: "Yes. Most of our Sylhet files are UK, so the counselors here know the CAS process and the 28-day maintenance rule in detail." },
      { q: "My sponsor lives abroad. Does that affect my application?", a: "It can. Funds from a sponsor outside Bangladesh need the right relationship evidence and the right account type. Bring the details to the first session and we will tell you what works." },
      { q: "Do you handle January intakes?", a: "Yes, January is a major intake for UK master's students and we run a full cycle for it." }
    ]
  }
];

// lib/data/posts.ts
var posts = [
  {
    slug: "how-much-money-needed-canada-study-permit-bangladesh",
    title: "How Much Money Do You Need for a Canada Study Permit from Bangladesh?",
    kind: "guide",
    published: "2026-11-18",
    updated: "2026-12-20",
    authorSlug: "counselor-canada",
    reviewerSlug: "counselor-canada",
    countrySlug: "study-in-canada",
    excerpt: "What IRCC actually asks for, how the GIC works, and the three mistakes that cost Bangladeshi students their study permit.",
    quickAnswer: "You need your first year tuition plus living costs for one year, usually held as a Guaranteed Investment Certificate. IRCC sets the living-cost figure and updates it, so confirm the current amount before you buy the GIC. Funds must be traceable and must not appear suddenly.",
    sections: [
      {
        heading: "What IRCC asks you to show",
        body: [
          "Two things: that your first year tuition is paid or can be paid, and that you can cover one year of living costs. Outside Quebec, the living-cost part is normally shown through a Guaranteed Investment Certificate from an approved bank.",
          "The living-cost figure is set by IRCC and has been raised more than once. Do not use a number you read on a forum. Check the current figure on the IRCC site, or ask your counselor, before you transfer anything."
        ]
      },
      {
        heading: "How the GIC works",
        body: [
          "You transfer the full amount to a Canadian bank before you apply. The bank issues a certificate confirming it holds the money. After you arrive, the bank releases part of it immediately and the rest in monthly instalments over the year.",
          "It is your money throughout. The GIC exists so a visa officer can see you will not run out in your first months."
        ]
      },
      {
        heading: "Where the money can come from",
        body: [
          "Your own account, your parents', or a close relative acting as sponsor. What matters is that the officer can follow the money. A balance that appears three days before you apply raises the obvious question.",
          "If your sponsor sells land or receives a gift, keep the deed, the receipt and the bank record. The explanation needs documents, not a letter saying it happened."
        ]
      },
      {
        heading: "Three mistakes that cause refusals",
        body: [
          "First, a sudden large deposit with no history behind it. Build the balance over months, not days.",
          "Second, funds that cover tuition but leave nothing for living costs, or the other way around. Both are required.",
          "Third, a study plan that does not match the money. If you are applying for a programme that costs more than your documented funds can support across its full length, the officer will say so."
        ]
      }
    ],
    tip: "Start building the bank statement at least six months before you plan to apply. Counselors can fix a weak statement of purpose in a week. Nobody can fix six months of missing transaction history.",
    faqs: [
      { q: "Is the GIC refundable if my visa is refused?", a: "Yes. Approved banks return the funds if your study permit is refused, subject to their own process and any administration fee. Keep the refusal letter, as the bank will ask for it." },
      { q: "Do I need a GIC if I apply to a Quebec institution?", a: "Quebec has its own process, including the CAQ, and the financial evidence differs. Ask your counselor about the Quebec requirement specifically." },
      { q: "Can I show a fixed deposit instead of a GIC?", a: "A GIC is the route most Bangladeshi applicants use and the one visa officers expect. Other evidence can be submitted, but it carries more risk." }
    ],
    sources: [
      { label: "IRCC \u2014 Study permit: Get the right documents", url: "https://www.canada.ca/en/immigration-refugees-citizenship.html" }
    ]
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
    excerpt: "The single rule that refuses more Bangladeshi UK applications than any other, and exactly how to satisfy it.",
    quickAnswer: "Your maintenance funds must sit in an acceptable account for 28 consecutive days, and the closing balance must be dated within 31 days of the day you apply. The balance must not drop below the required amount on any day in that window, not even once.",
    sections: [
      {
        heading: "What the 28 days actually means",
        body: [
          "Pick any 28 consecutive days. On every single one of those days, the account must hold at least the required amount. One dip on day 19, even for a few hours, resets the clock.",
          "The statement you submit must end no more than 31 days before you apply. So the window is narrow: wait too long after the 28 days and the statement goes stale."
        ]
      },
      {
        heading: "How much you need",
        body: [
          "Your first year tuition, minus any deposit you have already paid, plus living costs for nine months at the rate the Home Office sets. London has a higher rate than the rest of the UK.",
          "The rates are reviewed, so take the current figure from the Home Office guidance rather than from last year's checklist."
        ]
      },
      {
        heading: "Whose account it can be",
        body: [
          "Your own, or your parent's. If it is your parent's, you need your birth certificate showing the relationship and a letter from the parent giving consent.",
          "An uncle's or a cousin's account does not work for the Student route. This surprises many Sylhet applicants whose sponsor is a relative abroad, so check early."
        ]
      }
    ],
    tip: "Open the account and fund it a full two months before you intend to apply. That gives you 28 clean days plus room to recover if a transaction slips through.",
    faqs: [
      { q: "Can I use a fixed deposit for the UK maintenance requirement?", a: "The account must allow you to access the funds. Some fixed deposits qualify and some do not, depending on the terms. Have your counselor check the account type before you rely on it." },
      { q: "What if the balance dropped by a small amount for one day?", a: "The requirement is strict. If the balance fell below the required level on any day in the 28, you need a fresh 28-day period." },
      { q: "Does the money have to be in Bangladeshi Taka?", a: "No, but the statement must be converted at the official rate on the date of the closing balance, and a foreign currency account must still meet the full amount." }
    ],
    sources: [
      { label: "UK Home Office \u2014 Student route guidance", url: "https://www.gov.uk/student-visa" }
    ]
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
    excerpt: "Which European universities accept a Medium of Instruction letter, where it will not work, and what it costs you later.",
    quickAnswer: "Some universities in Romania, Lithuania and Hungary accept a Medium of Instruction letter or their own online test instead of IELTS. Germany, the Netherlands, Finland and Norway almost always require a recognised test. Skipping IELTS narrows your choices and can weaken the visa file.",
    sections: [
      {
        heading: "Where it genuinely works",
        body: [
          "Several Romanian, Lithuanian and Hungarian universities accept a Medium of Instruction certificate from your previous institution, or run a short online English interview instead.",
          "Get the acceptance in writing from the admissions office before you commit. A policy stated on a third-party website is not an acceptance."
        ]
      },
      {
        heading: "Where it does not",
        body: [
          "Germany, the Netherlands, Finland and Norway expect IELTS, TOEFL or an equivalent for English-taught programmes. A few make exceptions for applicants from fully English-medium universities, but it is an exception, not a route."
        ]
      },
      {
        heading: "What it costs you later",
        body: [
          "Two things. First, your shortlist shrinks to the universities that allow it, which may not include the programme you actually want. Second, a visa officer assessing whether you can cope with the course has one less piece of evidence to work with.",
          "An IELTS attempt costs far less than a lost intake. For most students the test is the cheaper decision."
        ]
      }
    ],
    tip: "If you are set on skipping IELTS, apply to three universities that accept MOI rather than one. Admission policies change between intakes, and a written acceptance from last year is not a guarantee for this one.",
    faqs: [
      { q: "Is a Medium of Instruction letter the same as an English certificate?", a: "No. It is a letter from your previous institution confirming the language of instruction was English. Whether it is accepted is entirely up to the receiving university." },
      { q: "Which European country is easiest without IELTS?", a: "Romania and Lithuania have the widest acceptance, but it varies by university and by programme. Check each one in writing." },
      { q: "Will skipping IELTS affect my visa?", a: "It can. The embassy assesses whether you can follow the course. A recognised test score is the clearest evidence available." }
    ],
    sources: [
      { label: "Study in Lithuania \u2014 admission requirements", url: "https://www.studyinlithuania.lt/" }
    ]
  },
  {
    slug: "september-2027-intake-deadlines",
    title: "September 2027 Intake: Deadlines You Should Already Be Working To",
    kind: "news",
    published: "2026-12-22",
    updated: "2026-12-22",
    authorSlug: "migration-agent",
    reviewerSlug: "counselor-canada",
    excerpt: "A month-by-month timeline for the September 2027 intake across Canada, the UK, Australia and Europe.",
    quickAnswer: "For a September 2027 start, book IELTS by February, apply to universities between February and May, and have your financial documents in place by April. Germany and Finland have fixed earlier deadlines in January and July respectively, with no extensions.",
    sections: [
      {
        heading: "January to February",
        body: [
          "Sit IELTS or PTE. Finland's main application round opens in January and closes within weeks, so Finland applicants work to that date, not to the general timeline.",
          "Begin building the bank statement. This is the month that matters most for the UK 28-day rule later."
        ]
      },
      {
        heading: "March to May",
        body: [
          "Submit university applications for Canada, the UK and Australia. The Netherlands closes most non-EU applications on 1 April or 1 May. Romania applicants should start now because the ministry Letter of Acceptance takes six to twelve weeks."
        ]
      },
      {
        heading: "June to July",
        body: [
          "Accept offers and pay deposits. Germany's main deadline is 15 July and embassy appointment slots in Dhaka are booked months ahead, so book the appointment the day you are admitted."
        ]
      },
      {
        heading: "July to August",
        body: [
          "Submit visa applications, complete medicals and biometrics, and attend the pre-departure briefing. Processing is slowest in these months because everyone applies at once."
        ]
      }
    ],
    tip: "Work backwards from the visa, not forwards from today. Pick your intake, subtract twelve weeks for the visa and eight for admission, and that is the week your documents must be ready.",
    faqs: [
      { q: "Is it too late to apply for September 2027?", a: "No, if you start now. It becomes difficult after May for Europe and after June for Canada and the UK." },
      { q: "Which deadline is the most unforgiving?", a: "Finland's January application round and the German embassy appointment queue. Neither can be extended once missed." }
    ],
    sources: [
      { label: "Studyinfo.fi \u2014 application periods", url: "https://studyinfo.fi/" }
    ]
  }
];
var postsByDate = [...posts].sort((a, b) => a.updated < b.updated ? 1 : -1);

// lib/data/images.ts
var CMS = "https://cms.maximuseducation.com.au/admin/uploads/page";
var HOME = `${CMS}/maximus-education-and-migration`;
var ABOUT = `${CMS}/about-us`;
var img = {
  /** Full-bleed hero photograph behind the home page headline. */
  hero: `${HOME}/1724137772HP7eU.jpg`,
  /** Background of the "Get Free Counseling Today" band. */
  ctaBand: `${HOME}/1725531561IBxub.jpg`,
  /** Country photographs that exist today. */
  country: {
    "study-in-malaysia": `${HOME}/1725531586PwXwJ.jpg`,
    "study-in-australia": `${HOME}/1725531619lLQgz.jpg`,
    "study-in-uk": `${HOME}/172553163079iym.jpg`
  },
  /**
   * The flag / emblem graphics that sit on the destination cards on the
   * current site. Countries without one fall back to the emoji flag.
   */
  countryGraphic: {
    "study-in-malaysia": `${HOME}/1724046397vd7XR.svg`,
    "study-in-australia": `${HOME}/1724046264PrrJ3.svg`,
    "study-in-uk": `${HOME}/1724680237iq2ky.png`
  },
  /**
   * Students, offices and counseling sessions. Not tied to any one country,
   * so they stand in wherever a specific photograph does not exist yet.
   */
  people: [
    `${HOME}/1725532471gOJbJ.jpg`,
    `${HOME}/1725532471lqDoh.jpg`,
    `${HOME}/1725532471DmKo1.jpg`,
    `${HOME}/1725532471F3OVa.jpg`,
    `${ABOUT}/1725535453NmzSa.jpg`,
    `${ABOUT}/17255354531bttR.jpg`,
    `${ABOUT}/1725535453VU6E5.jpg`,
    `${ABOUT}/17255354535KLal.jpg`
  ],
  /** The four-photo row on About. */
  aboutGallery: [
    `${ABOUT}/1725535453NmzSa.jpg`,
    `${ABOUT}/17255354531bttR.jpg`,
    `${ABOUT}/1725535453VU6E5.jpg`,
    `${ABOUT}/17255354535KLal.jpg`
  ],
  /** Mission / Vision / Goal cards on About. */
  mission: `${ABOUT}/1725537463dy74p.jpg`,
  vision: `${ABOUT}/1725537475zR8HF.jpg`,
  goal: `${ABOUT}/1725537485USpgi.jpg`,
  /** Director's portrait for the welcome message. */
  director: `${ABOUT}/1726046929PwuwQ.png`,
  /** Student avatars on the testimonial cards. */
  avatars: {
    "rashika-caldera": `${HOME}/17255316638eqma.svg`,
    "faisal-murshed": `${HOME}/1725531677tgHsb.svg`,
    "fazilatun-nesa-fizma": `${HOME}/1725531730aBZDn.svg`,
    "tamim-nur-rahman": `${HOME}/17255316998aFsR.svg`,
    "alim-gharami": `${HOME}/1725531708A6XLV.svg`
  }
};
var partnerLogos = [
  "1725533181RsiXi",
  "1725533181n4jO6",
  "17255331819L2cY",
  "1725533181jkv1X",
  "1725533181B3nzZ",
  "1725533188tNbKz",
  "17255331888ZYIo",
  "1725533188Wdb8G",
  "1725533188wfMUS",
  "1725533188xsnoL",
  "1725533198oC5e3",
  "172553319873uSk",
  "1725533198U66Vb",
  "1725533198ATshN",
  "17255331980VE3V",
  "1725533202BIPwd"
].map((id) => `${HOME}/${id}.png`);
function countryPhoto(slug) {
  if (img.country[slug]) return img.country[slug];
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = hash * 31 + slug.charCodeAt(i) >>> 0;
  return img.people[hash % img.people.length];
}

// lib/data/content.ts
var services = [
  {
    slug: "student-counseling",
    title: "Student Counseling",
    short: "A free session where we look at your results and tell you what is realistic.",
    body: "You sit with a counselor for about 45 minutes. We go through your academic results, your budget and what you want to do after you graduate, and tell you which destinations and courses are actually within reach. If your plan will not work, we say so in the first session, not after you have paid anything."
  },
  {
    slug: "course-and-university-selection",
    title: "Course and University Selection",
    short: "A shortlist built around your grades, budget and work plans, not around commission.",
    body: "We build a shortlist of three to five programs with the entry requirement, the fee, the intake and the post-study work rights set out side by side. You choose from that list knowing what each option costs and where it leads."
  },
  {
    slug: "university-admission",
    title: "University Admission",
    short: "Application, documents, offer letter and deposit, handled end to end.",
    body: "We prepare the application, check every document before it goes, follow up with the admissions office and keep you updated. You hear from us when something moves, and you hear from us when nothing has moved for a week."
  },
  {
    slug: "scholarship-support",
    title: "Scholarship Support",
    short: "Finding the awards you qualify for and preparing the application properly.",
    body: "Most students miss scholarships because of deadlines, not because of grades. We track the windows for government and university awards across all thirteen destinations, tell you which ones you can realistically win, and help you prepare the documents in time."
  },
  {
    slug: "visa-application-guidance",
    title: "Visa Application Guidance",
    short: "Financial documents, statement of purpose, biometrics and submission.",
    body: "This is where most applications are lost. We review your funds and sponsor documents against the official requirement, work through your statement of purpose with you, and prepare the file before it is submitted. If a refusal happens, we read the refusal letter with you and fix the cause before reapplying."
  },
  {
    slug: "pre-departure-briefing",
    title: "Pre-departure Briefing",
    short: "What to pack, what to expect and what to do in your first week.",
    body: "Before each intake we run a briefing for departing students: airport and immigration, accommodation, bank account, SIM, transport card, registering with the university, and the mistakes students make in the first month. Parents are welcome."
  }
];
var events = [
  {
    slug: "canada-spot-assessment-dhaka",
    title: "Canada Spot Assessment Day \u2014 Dhaka",
    date: "2027-02-14",
    venue: "Maximus Banani Office",
    city: "Dhaka",
    countries: ["study-in-canada"],
    type: "Spot assessment",
    summary: "Bring your transcripts and IELTS result and get an on-the-spot assessment for September 2027 college and university intakes. Representatives from partner institutions attend."
  },
  {
    slug: "uk-january-intake-seminar-sylhet",
    title: "UK January Intake Seminar \u2014 Sylhet",
    date: "2027-02-21",
    venue: "Maximus Sylhet Office",
    city: "Sylhet",
    countries: ["study-in-uk"],
    type: "Seminar",
    summary: "A walkthrough of the UK January intake: choosing a university, the CAS process, and the 28-day maintenance rule that causes most refusals."
  },
  {
    slug: "study-in-europe-webinar",
    title: "Study in Europe Webinar \u2014 Tuition, Scholarships and Schengen",
    date: "2027-03-06",
    venue: "Online (Zoom)",
    city: "Online",
    countries: [
      "study-in-germany",
      "study-in-finland",
      "study-in-norway",
      "study-in-lithuania",
      "study-in-hungary",
      "study-in-romania",
      "study-in-netherlands"
    ],
    type: "Webinar",
    summary: "One session covering all seven European destinations: where tuition is free, where scholarships cover it, and what the blocked account actually requires."
  },
  {
    slug: "australia-education-fair-chattogram",
    title: "Australia Education Fair \u2014 Chattogram",
    date: "2027-03-20",
    venue: "Maximus Chattogram Office",
    city: "Chattogram",
    countries: ["study-in-australia"],
    type: "Education fair",
    summary: "Meet representatives from Australian universities and regional campuses for the July 2027 intake, and get your Genuine Student statement reviewed on the day."
  },
  {
    slug: "south-korea-gks-briefing",
    title: "Global Korea Scholarship Briefing",
    date: "2027-01-17",
    venue: "Maximus Dhanmondi Office",
    city: "Dhaka",
    countries: ["study-in-south-korea"],
    type: "Seminar",
    summary: "How the GKS application works, what the selection panel looks for, and the document timeline you need to start in November.",
    past: true
  },
  {
    slug: "malaysia-spot-assessment-dhaka",
    title: "Malaysia Spot Assessment \u2014 Dhaka",
    date: "2026-11-29",
    venue: "Maximus Banani Office",
    city: "Dhaka",
    countries: ["study-in-malaysia"],
    type: "Spot assessment",
    summary: "On-the-spot offers for the January 2027 intake at partner universities in Kuala Lumpur and Subang Jaya.",
    past: true
  }
];
var upcomingEvents = events.filter((e) => !e.past);
var pastEvents = events.filter((e) => e.past);
var successStories = [
  {
    slug: "rashika-caldera",
    consent: true,
    paraphrase: true,
    student: "Rashika Caldera",
    countrySlug: "study-in-new-zealand",
    university: "The University of Auckland",
    course: "Student visa \u2014 family visas granted",
    kind: "review",
    rating: 5,
    avatar: img.avatars["rashika-caldera"],
    quote: "Visas granted for Rashika and her family, from first consultation through to the grant letter."
  },
  {
    slug: "faisal-murshed",
    consent: true,
    paraphrase: true,
    student: "Faisal Murshed",
    countrySlug: "study-in-australia",
    university: "RMIT University",
    course: "Student visa granted",
    kind: "review",
    rating: 5,
    avatar: img.avatars["faisal-murshed"],
    quote: "Admission and student visa for RMIT, handled end to end."
  },
  {
    slug: "fazilatun-nesa-fizma",
    consent: true,
    paraphrase: true,
    student: "Fazilatun Nesa Fizma",
    countrySlug: "study-in-australia",
    university: "University of Tasmania",
    course: "Application to visa in two months",
    kind: "review",
    rating: 5,
    avatar: img.avatars["fazilatun-nesa-fizma"],
    quote: "Application to visa approval completed inside two months."
  },
  {
    slug: "tamim-nur-rahman",
    consent: true,
    paraphrase: true,
    student: "Tamim Nur Rahman",
    countrySlug: "study-in-australia",
    university: "Central Queensland University",
    course: "Master of Information Technology",
    kind: "review",
    rating: 5,
    avatar: img.avatars["tamim-nur-rahman"],
    quote: "A complex case: admission to a Master of IT and a student visa granted."
  },
  {
    slug: "alim-gharami",
    consent: true,
    paraphrase: true,
    student: "Alim Gharami",
    countrySlug: "study-in-uk",
    university: "Ravensbourne University",
    course: "UK student visa granted",
    kind: "review",
    rating: 5,
    avatar: img.avatars["alim-gharami"],
    quote: "Supported from the first consultation through to the UK student visa."
  }
];
var mediaItems = [
  { slug: "placeholder-tv-1", placeholder: true, outlet: "Outlet name", type: "TV", date: "2026-10-02", headline: "Replace with the real headline of the coverage", summary: "One or two lines describing what the segment covered. Link to the original broadcast or article." },
  { slug: "placeholder-print-1", placeholder: true, outlet: "Outlet name", type: "Print", date: "2026-08-19", headline: "Replace with the real headline of the coverage", summary: "One or two lines describing what the article covered. Link to the original." },
  { slug: "placeholder-online-1", placeholder: true, outlet: "Outlet name", type: "Online", date: "2026-06-11", headline: "Replace with the real headline of the coverage", summary: "One or two lines describing what the piece covered. Link to the original." }
];
var pressReleases = [
  { slug: "placeholder-release-1", placeholder: true, title: "Replace with a real announcement", date: "2026-11-05", summary: "New office, partnership, event or milestone announcement. Keep one paragraph here and the full text on the page." }
];
var authors = [
  { slug: "counselor-canada", name: "Counselor name", role: "Senior Counselor \u2014 Canada", years: "8 years", countries: "Canada, USA", bio: "Replace with the counselor's real bio: how long they have worked on this destination, how many files they have handled, and what they specialise in." },
  { slug: "counselor-uk", name: "Counselor name", role: "Senior Counselor \u2014 UK and Europe", years: "6 years", countries: "UK, Germany, Netherlands", bio: "Replace with the counselor's real bio." },
  { slug: "migration-agent", name: "Agent name", role: "Registered Migration Agent", years: "11 years", countries: "Australia", bio: "Replace with the agent's real bio and MARA registration number." }
];
var flagshipScholarships = [
  { name: "Global Korea Scholarship (GKS)", who: "Bachelor's and master's applicants with strong results", body: "Tuition, a monthly stipend, airfare and a year of Korean language study, funded by the Korean government. Applications usually open February to March.", countrySlug: "study-in-south-korea" },
  { name: "Stipendium Hungaricum", who: "Bangladeshi applicants at all levels", body: "Full tuition, a monthly stipend and an accommodation contribution. Bangladesh is a partner country and the window usually closes in mid-January.", countrySlug: "study-in-hungary" },
  { name: "Chevening Scholarship", who: "Applicants with at least two years of work experience", body: "A fully funded UK master's including tuition, living costs and flights. Applications open around August.", countrySlug: "study-in-uk" },
  { name: "Finnish university tuition scholarships", who: "Admitted non-EU students", body: "Most Finnish universities award 50 to 100 percent of tuition with the admission decision, with no separate application.", countrySlug: "study-in-finland" },
  { name: "DAAD Scholarships", who: "Master's and PhD applicants, often with work experience", body: "A monthly stipend plus travel and insurance for study in Germany. Fixed and early application windows.", countrySlug: "study-in-germany" },
  { name: "Holland Scholarship", who: "First-year bachelor's and master's students", body: "Around EUR 5,000 towards your first year in the Netherlands. Applications usually close in February.", countrySlug: "study-in-netherlands" },
  { name: "Romanian Government Scholarships", who: "Non-EU applicants", body: "Tuition, accommodation and a monthly allowance, through a fixed annual cycle that usually closes in March.", countrySlug: "study-in-romania" },
  { name: "University merit scholarships", who: "Students with strong HSC, Diploma or Bachelor results", body: "Partial fee reductions offered directly by universities in every destination we work with, often awarded automatically from your application.", countrySlug: void 0 }
];
var siteFaqs = [
  {
    group: "Getting started",
    items: [
      { q: "Is counseling at Maximus free?", a: "Yes. Counseling, course and university selection, admission support and visa guidance are free. You pay university and government fees directly to those bodies, never through us." },
      { q: "When should I start my application?", a: "Nine to twelve months before your intake. Admission takes four to eight weeks, the visa takes another four to twelve, and scholarship deadlines usually fall six months before the course starts." },
      { q: "What do I need for the first session?", a: "Your transcripts and certificates, your passport if you have one, and your IELTS or PTE result if you have sat it. If you have none of these yet, come anyway." },
      { q: "Can I apply without IELTS?", a: "For some destinations, yes. Malaysia, Romania and parts of Europe accept a Medium of Instruction letter or an internal test. For Canada, Australia and the UK we almost always recommend sitting the test, because the visa decision is stronger with it." }
    ]
  },
  {
    group: "Money",
    items: [
      { q: "How much money do I need in the bank?", a: "It depends on the destination. The UK asks for your first-year tuition plus nine months of living costs held for 28 days. Canada asks for tuition plus a GIC. Germany asks for a blocked account. Your counselor will give you the current figure for your destination, because these change." },
      { q: "Can my uncle or relative sponsor me?", a: "Usually yes, with the right relationship evidence and the right type of account. Rules differ by country, so bring the sponsor's details to the first session rather than assuming." },
      { q: "Can part-time work cover my fees?", a: "No. Part-time work covers part of your living costs, not your tuition. Any agent who tells you otherwise is setting you up for a refusal." },
      { q: "Are scholarships realistic for an average student?", a: "Partial scholarships, yes, in most destinations. Full scholarships like GKS, Stipendium Hungaricum and Chevening are competitive and need strong results or work experience." }
    ]
  },
  {
    group: "Visas",
    items: [
      { q: "What is the most common reason for a student visa refusal?", a: "Financial documents that do not meet the requirement, and statements of purpose that do not explain why this course, this country and what comes next. Both are fixable before you submit." },
      { q: "If my visa is refused, can I reapply?", a: "Yes. The refusal letter sets out the reasons. We read it with you, fix the cause, and reapply. Reapplying without addressing the reason usually fails again." },
      { q: "Can I take my spouse with me?", a: "Dependant rules have tightened in the UK, Canada and Australia, and now usually apply only to research postgraduate and doctoral students. Check for your specific course before planning." },
      { q: "How long does a student visa take?", a: "Between three weeks and three months depending on the destination and the time of year. Each country page on this site gives the current range and the official source." }
    ]
  },
  {
    group: "About Maximus",
    items: [
      { q: "How long has Maximus been operating?", a: "Since 2014, with 3,100 visa successes across seven destinations." },
      { q: "Which accreditations do you hold?", a: "FADCAB, ASIC (Australian Securities & Investments Commission), QEAC Australia and ISANA, and we have a Registered Migration Agent on staff." },
      { q: "Do you only work with certain universities?", a: "We work with partner institutions across all thirteen destinations, and we will tell you when the right option for you is one we do not represent." },
      { q: "Can I book an online session instead of visiting an office?", a: "Yes. Choose virtual counseling on the booking form and a counselor will call you at the time you pick." }
    ]
  }
];

// lib/data/countries/canada.ts
var canada = {
  slug: "study-in-canada",
  name: "Canada",
  flag: "\u{1F1E8}\u{1F1E6}",
  region: "core",
  inHeader: true,
  blurb: "Work while you study, a three-year post-study permit, and a clear road to permanent residence.",
  intro: "Canada takes more Bangladeshi students every year than almost any other destination. You can work 24 hours a week during term, stay up to three years after you graduate, and use that work experience to apply for permanent residence. This page covers what it costs, what you need, and how long the visa takes.",
  whyCards: [
    {
      title: "A real pathway to PR",
      body: "Work after graduation counts towards permanent residence through Express Entry. Few countries connect study and settlement this directly."
    },
    {
      title: "Earn while you learn",
      body: "You can work up to 24 hours a week off campus during term and full time in scheduled breaks, which covers a good part of your living costs."
    },
    {
      title: "Degrees employers recognise",
      body: "Canadian qualifications are accepted across North America, and co-op programs put you in a paid workplace before you finish."
    }
  ],
  education: [
    { label: "Universities and colleges", value: "Around 100 universities and 150+ public colleges", year: "2026", source: "Universities Canada / Colleges and Institutes Canada", verified: false },
    { label: "Degree types", value: "Diploma, Advanced Diploma, Bachelor, Post-graduate Certificate, Master's, PhD" },
    { label: "Teaching language", value: "English, and French in Quebec" },
    { label: "Intakes", value: "September (Fall), January (Winter), May (Summer)" },
    { label: "Part-time work rule", value: "Up to 24 hours per week off campus during term", year: "2026", source: "IRCC", sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship.html", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Ottawa" },
    { label: "Population", value: "About 41 million", year: "2026", source: "Statistics Canada", verified: false },
    { label: "Currency", value: "Canadian Dollar (CAD)" },
    { label: "Official languages", value: "English and French" },
    { label: "Time difference with Bangladesh", value: "Toronto is 11 hours behind Dhaka; Vancouver is 14 hours behind" }
  ],
  weather: [
    { label: "Climate", value: "Four clear seasons. Much colder than Bangladesh for roughly five months of the year." },
    { label: "Winter (Dec\u2013Feb)", value: "Toronto \u22126\xB0C to 0\xB0C; Winnipeg can fall below \u221220\xB0C", year: "2026", source: "Environment and Climate Change Canada", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "20\xB0C to 28\xB0C in most student cities", year: "2026", source: "Environment and Climate Change Canada", verified: false },
    { label: "What to pack", value: "Buy your winter coat and boots in Canada. Bangladeshi winter clothing is not enough." }
  ],
  popularSubjects: [
    "Computer Science and IT",
    "Business and Management",
    "Engineering",
    "Health and Nursing",
    "Data Analytics",
    "Hospitality and Tourism",
    "Supply Chain and Logistics",
    "Early Childhood Education"
  ],
  universities: [
    { name: "University of Toronto", city: "Toronto", ranking: "Top 25 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of British Columbia", city: "Vancouver", ranking: "Top 40 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "McGill University", city: "Montreal", ranking: "Top 35 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Alberta", city: "Edmonton", ranking: "Top 120 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Waterloo", city: "Waterloo", ranking: "Known for co-op and engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Seneca Polytechnic", city: "Toronto", ranking: "Large public college, strong diploma and PG certificate intake" },
    { name: "Conestoga College", city: "Kitchener", ranking: "Public college with heavy Bangladeshi enrolment" },
    { name: "Humber Polytechnic", city: "Toronto", ranking: "Public college, business and media programs" }
  ],
  costs: [
    { level: "College diploma / advanced diploma", tuition: "CAD 15,000 \u2013 20,000 per year", note: "Two to three years" },
    { level: "Post-graduate certificate", tuition: "CAD 15,000 \u2013 22,000 per year", note: "One to two years" },
    { level: "Bachelor's degree", tuition: "CAD 25,000 \u2013 45,000 per year" },
    { level: "Master's degree", tuition: "CAD 20,000 \u2013 45,000 per year", note: "Course-based master's are usually cheaper than research ones" }
  ],
  livingCost: {
    label: "Living cost",
    value: "CAD 1,200 \u2013 1,800 per month in Toronto and Vancouver; CAD 900 \u2013 1,300 in smaller cities",
    year: "2026",
    source: "IRCC cost-of-living guidance and university estimates",
    verified: false
  },
  currency: { code: "CAD", name: "Canadian Dollar" },
  visaName: "Canada study permit",
  visaSteps: [
    { title: "1. Get your Letter of Acceptance", body: "Apply to a Designated Learning Institution (DLI) and accept the offer. Only a DLI letter works for a study permit." },
    { title: "2. Get your Provincial Attestation Letter", body: "Most applicants now need a PAL or TAL from the province where they will study. Your institution issues it after you pay the deposit." },
    { title: "3. Pay tuition and the GIC", body: "Pay the first instalment of tuition and buy a Guaranteed Investment Certificate to show living costs." },
    { title: "4. Medical and biometrics", body: "Do your upfront medical with an IRCC panel physician in Dhaka, then give biometrics at the VFS centre." },
    { title: "5. Submit online and wait", body: "Apply on the IRCC portal with your study plan, funds and documents. Track the application there." }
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
    "Passport-size photographs to IRCC specification"
  ],
  proofOfFunds: {
    label: "Proof of funds",
    value: "First year tuition plus a GIC covering living costs for one year, outside Quebec",
    year: "2026",
    source: "IRCC \u2014 financial requirement for study permit applicants",
    sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
    verified: false
  },
  processingTime: {
    label: "Processing time",
    value: "Typically 6 to 12 weeks from Bangladesh once biometrics are given",
    year: "2026",
    source: "IRCC processing time tool",
    verified: false
  },
  intakes: [
    { name: "Fall", months: "September", applyBy: "Apply by February\u2013April", note: "The main intake. Most programs and most scholarship money sit here." },
    { name: "Winter", months: "January", applyBy: "Apply by June\u2013August", note: "Good second option if you miss September." },
    { name: "Summer", months: "May", applyBy: "Apply by October\u2013December", note: "Limited programs, mostly at colleges." }
  ],
  englishRequirement: "IELTS 6.0 overall with no band under 5.5 for most college programs, and 6.5 overall for most university degrees. PTE and TOEFL are widely accepted.",
  noIeltsOption: "A few colleges accept Duolingo or their own English test, but the study permit is stronger with a recognised IELTS or PTE score. We rarely recommend the no-IELTS route for Canada.",
  scholarships: [
    { name: "University entrance scholarships", who: "High achievers at Bachelor level", body: "Many universities award CAD 2,000 to 10,000 automatically on your admission score. No separate form in most cases." },
    { name: "Graduate funding and assistantships", who: "Research master's and PhD applicants", body: "Research supervisors fund students through teaching or research assistantships. Contact the supervisor before you apply." },
    { name: "College bursaries", who: "Diploma and PG certificate students", body: "Smaller awards, usually CAD 1,000 to 5,000, applied after your first semester results." }
  ],
  jobSectors: ["Information technology", "Healthcare and aged care", "Skilled trades", "Finance and accounting", "Logistics and supply chain", "Early childhood education"],
  partTimeWork: { label: "Part-time work", value: "Up to 24 hours per week off campus during term, full time in scheduled breaks", year: "2026", source: "IRCC", verified: false },
  postStudyWork: { label: "Post-study work", value: "Post-Graduation Work Permit of up to 3 years, depending on course length and field of study", year: "2026", source: "IRCC \u2014 PGWP eligibility", verified: false },
  cities: [
    { name: "Toronto", body: "The biggest job market and the biggest Bangladeshi community. Rent is the highest in the country, so share accommodation early." },
    { name: "Vancouver", body: "Mild winters and a strong tech sector. Expensive, but you will not face \u221220\xB0C." },
    { name: "Montreal", body: "The cheapest of the big three. French helps in daily life, though many programs are taught in English." },
    { name: "Calgary", body: "Lower rent, energy and logistics jobs, and a growing student population." }
  ],
  studentLife: "Dhaka students usually settle fastest in Toronto and Calgary, where Bangladeshi grocers, mosques and community associations are easy to find. Campuses run orientation, free counselling and student jobs through the career centre. Winter is the hardest adjustment, not the study.",
  faqs: [
    { q: "Can I study in Canada without IELTS?", a: "A small number of colleges accept Duolingo or an internal test. But visa officers assess whether you can cope with the course, and a recognised IELTS or PTE score makes that case far more easily. For Canada we usually advise taking IELTS." },
    { q: "How much bank balance do I need for a Canada study permit?", a: "You need your first year tuition plus funds for living costs, usually held as a GIC. The exact living-cost figure is set by IRCC and changes, so check the current amount with your counselor before you buy the GIC." },
    { q: "What is a PAL and do I need one?", a: "A Provincial Attestation Letter confirms your place counts within the province's study permit cap. Most undergraduate and college applicants need one. Your institution issues it after you pay the deposit." },
    { q: "Is a college diploma worse than a university degree for PR?", a: "No. A two-year public college diploma can qualify you for a three-year post-graduation work permit, and that work experience is what counts for Express Entry. The institution must be a public DLI." },
    { q: "Can my spouse come with me?", a: "Spousal open work permits are now limited to the spouses of students in master's, doctoral and certain professional programs. Check your specific program before you plan on it." },
    { q: "How long does the study permit take from Bangladesh?", a: "Most applications from Dhaka are decided within 6 to 12 weeks after biometrics. Apply at least four months before your intake so a delay does not cost you the semester." },
    { q: "Can I change college after I arrive?", a: "You can, but transferring in your first semester draws attention from IRCC and can affect your post-graduation work permit. Choose carefully before you apply, not after." },
    { q: "What happens if my visa is refused?", a: "You get a refusal letter with reasons, and you can reapply once those reasons are addressed. Most refusals from Bangladesh come down to funds, study plan, or weak ties to home. We review the letter with you and fix the file before reapplying." }
  ],
  hubFacts: []
};

// lib/data/countries/south-korea.ts
var southKorea = {
  slug: "study-in-south-korea",
  name: "South Korea",
  flag: "\u{1F1F0}\u{1F1F7}",
  region: "core",
  inHeader: true,
  blurb: "Low tuition, heavy government scholarships, and a tech industry that hires graduates.",
  intro: "South Korea is the cheapest serious destination on this list once scholarships are counted. Most universities cut 30 to 70 percent of tuition for international students with good grades. You can work part time after six months, and the big technology and manufacturing firms recruit from Korean campuses.",
  whyCards: [
    { title: "Tuition after scholarship is low", body: "Most universities reduce tuition by 30 to 70 percent for international students. Some government scholarships cover everything, including airfare." },
    { title: "English-taught degrees exist", body: "Hundreds of bachelor's and master's programs are taught fully in English, especially in engineering, business and IT." },
    { title: "Industry on the doorstep", body: "Samsung, LG, Hyundai, SK and Naver all recruit from Korean campuses, and internships are built into many programs." }
  ],
  education: [
    { label: "Universities", value: "Around 370 higher education institutions", year: "2026", source: "Korean Ministry of Education", verified: false },
    { label: "Degree types", value: "Bachelor (4 years), Master's (2 years), PhD, plus 1-year Korean language programs" },
    { label: "Teaching language", value: "Korean, with a large number of English-taught programs" },
    { label: "Intakes", value: "March (Spring) and September (Fall)" },
    { label: "Part-time work rule", value: "Up to 25 hours per week during term after 6 months, with university permission", year: "2026", source: "Korea Immigration Service", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Seoul" },
    { label: "Population", value: "About 51 million", year: "2026", source: "Statistics Korea", verified: false },
    { label: "Currency", value: "South Korean Won (KRW)" },
    { label: "Official language", value: "Korean" },
    { label: "Time difference with Bangladesh", value: "Seoul is 3 hours ahead of Dhaka" }
  ],
  weather: [
    { label: "Climate", value: "Four seasons, with a hot humid summer close to what you know and a dry cold winter." },
    { label: "Winter (Dec\u2013Feb)", value: "Seoul \u22126\xB0C to 3\xB0C", year: "2026", source: "Korea Meteorological Administration", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "23\xB0C to 31\xB0C with a monsoon in July", year: "2026", source: "Korea Meteorological Administration", verified: false },
    { label: "What to pack", value: "A proper winter coat. Summer will feel familiar; winter will not." }
  ],
  popularSubjects: ["Computer Science and IT", "Electrical and Electronic Engineering", "Business and Trade", "Korean Language", "Mechanical Engineering", "Media and Design", "Hotel and Tourism Management"],
  universities: [
    { name: "Seoul National University", city: "Seoul", ranking: "Top 40 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "KAIST", city: "Daejeon", ranking: "Top 60 worldwide, science and engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Yonsei University", city: "Seoul", ranking: "Top 80 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Korea University", city: "Seoul", ranking: "Top 80 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Sungkyunkwan University", city: "Seoul", ranking: "Top 150 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Kyungpook National University", city: "Daegu", ranking: "National university, generous scholarship rates" }
  ],
  costs: [
    { level: "Korean language program", tuition: "KRW 1,400,000 \u2013 1,800,000 per 10-week term" },
    { level: "Bachelor's degree", tuition: "KRW 4,000,000 \u2013 9,000,000 per year", note: "Before scholarship. Most students pay far less." },
    { level: "Master's degree", tuition: "KRW 5,000,000 \u2013 11,000,000 per year", note: "Engineering costs more than humanities" }
  ],
  livingCost: { label: "Living cost", value: "KRW 700,000 \u2013 1,100,000 per month, lower outside Seoul; a dormitory room is the cheapest option", year: "2026", source: "University cost-of-living estimates", verified: false },
  currency: { code: "KRW", name: "South Korean Won" },
  visaName: "D-2 student visa (D-4 for language programs)",
  visaSteps: [
    { title: "1. Secure admission", body: "Apply directly to the university. Korean universities handle most applications themselves, not through a central portal." },
    { title: "2. Receive the Certificate of Admission", body: "The university issues a standard admission certificate and, in many cases, applies for your visa issuance number." },
    { title: "3. Prepare financial documents", body: "Bank statements must sit in the account for the required period. Sudden deposits are the most common reason for refusal." },
    { title: "4. Apply at the Korean Embassy in Dhaka", body: "Submit the application with originals. Some applicants are called for interview." },
    { title: "5. Register after arrival", body: "Apply for your Alien Registration Card within 90 days of landing." }
  ],
  visaDocuments: ["Valid passport", "Certificate of Admission from the university", "Academic transcripts and certificates, attested", "Bank statement showing required funds, held for the required period", "Sponsor documents and relationship proof", "Tuberculosis test certificate from an approved centre", "Passport photographs", "Visa application form and fee"],
  proofOfFunds: { label: "Proof of funds", value: "Around USD 20,000 equivalent for a degree program, held in the account for the required period", year: "2026", source: "Korean Embassy Dhaka", verified: false },
  processingTime: { label: "Processing time", value: "Typically 3 to 6 weeks after submission in Dhaka", year: "2026", source: "Korean Embassy Dhaka", verified: false },
  intakes: [
    { name: "Spring", months: "March", applyBy: "Apply by September\u2013November", note: "The bigger intake for degree programs." },
    { name: "Fall", months: "September", applyBy: "Apply by March\u2013May" }
  ],
  englishRequirement: "IELTS 5.5 to 6.5 for English-taught programs. Korean-taught programs need TOPIK level 3 or above.",
  noIeltsOption: "Some universities waive IELTS if your previous degree was taught in English and you provide a medium of instruction certificate.",
  scholarships: [
    { name: "Global Korea Scholarship (GKS)", who: "Strong academic records at Bachelor and Master's level", body: "Government scholarship covering tuition, a monthly stipend, airfare and a year of Korean language study. Applications usually open between February and March." },
    { name: "University tuition reduction", who: "Almost all international students", body: "Universities commonly cut 30 to 70 percent of tuition based on your grades, and keep it if you maintain a minimum GPA." },
    { name: "TOPIK-based awards", who: "Students with Korean language ability", body: "Extra reductions for TOPIK level 3 and above, which is worth planning for if you study a language year first." }
  ],
  jobSectors: ["Electronics and semiconductors", "IT and software", "Automotive manufacturing", "Trade and logistics", "Beauty and cosmetics", "Tourism and hospitality"],
  partTimeWork: { label: "Part-time work", value: "Up to 25 hours per week during term after your first 6 months, with permission", year: "2026", source: "Korea Immigration Service", verified: false },
  postStudyWork: { label: "Post-study work", value: "D-10 job-seeking visa for up to 2 years after graduation", year: "2026", source: "Korea Immigration Service", verified: false },
  cities: [
    { name: "Seoul", body: "Everything is here, and so is the highest rent. Dormitory first, then share a room with a classmate." },
    { name: "Busan", body: "Coastal, cheaper, and strong in logistics and shipping. Summers feel like Chattogram." },
    { name: "Daejeon", body: "The research city. KAIST and government labs mean engineering students find work nearby." },
    { name: "Daegu", body: "Low cost of living and national universities with high scholarship rates." }
  ],
  studentLife: "Korean campuses run dormitories, buddy programs and free Korean classes. Learning basic Korean matters more than in any other destination on this site, because part-time jobs and daily life run in Korean. Halal food is available in Seoul, Busan and Ansan, less so elsewhere.",
  faqs: [
    { q: "Is South Korea cheaper than Canada or Australia?", a: "Yes, usually by a wide margin, because most universities cut tuition by 30 to 70 percent for international students and dormitory rent is low. Living costs outside Seoul are modest." },
    { q: "Do I need to know Korean?", a: "Not for an English-taught degree, but you will need it for a part-time job and for daily life. Most students take the free campus classes and sit TOPIK in their first year." },
    { q: "What is the Global Korea Scholarship?", a: "A government scholarship that covers tuition, a monthly stipend, airfare and a year of language study. It is competitive and the application window is short, so prepare documents months ahead." },
    { q: "Can I work while studying in Korea?", a: "Yes, usually after your first six months, up to 25 hours a week during term with university permission. Hours and conditions are set by immigration and change, so confirm the current rule." },
    { q: "Why do Korean student visas get refused?", a: "Most refusals from Bangladesh come down to bank statements that were funded suddenly before the application, or documents that do not match. Keep funds in place for the full required period." },
    { q: "Can I stay in Korea after I graduate?", a: "You can apply for a D-10 job-seeking visa for up to two years, and switch to a work visa once you are hired." }
  ],
  hubFacts: []
};

// lib/data/countries/australia.ts
var australia = {
  slug: "study-in-australia",
  name: "Australia",
  flag: "\u{1F1E6}\u{1F1FA}",
  region: "core",
  inHeader: true,
  blurb: "Unlimited work rights in breaks, strong graduate visas, and a two-hour time difference.",
  intro: "Australia has taken Bangladeshi students for decades, so the pathway is well worn and the community is large. You can work 48 hours a fortnight during term, stay two to four years after graduation on a Temporary Graduate visa, and study in a time zone only four hours ahead of Dhaka.",
  whyCards: [
    { title: "Post-study work of 2 to 4 years", body: "The Temporary Graduate visa length depends on your qualification and where you studied. Regional campuses get longer." },
    { title: "Regional study pays twice", body: "Study outside Sydney, Melbourne and Brisbane and you get extra post-study work time plus extra points towards skilled migration." },
    { title: "Work rights that cover rent", body: "48 hours a fortnight during term and unlimited hours in scheduled breaks, at Australian wage levels." }
  ],
  education: [
    { label: "Universities and colleges", value: "43 universities plus a large registered VET sector", year: "2026", source: "Department of Education / TEQSA", verified: false },
    { label: "Degree types", value: "Certificate III/IV, Diploma, Bachelor, Graduate Diploma, Master's, PhD" },
    { label: "Teaching language", value: "English" },
    { label: "Intakes", value: "February (Semester 1), July (Semester 2), and November at some providers" },
    { label: "Part-time work rule", value: "48 hours per fortnight during term, unlimited in scheduled breaks", year: "2026", source: "Department of Home Affairs", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Canberra" },
    { label: "Population", value: "About 27 million", year: "2026", source: "Australian Bureau of Statistics", verified: false },
    { label: "Currency", value: "Australian Dollar (AUD)" },
    { label: "Official language", value: "English" },
    { label: "Time difference with Bangladesh", value: "Sydney is 5 hours ahead of Dhaka in winter, 6 in daylight saving" }
  ],
  weather: [
    { label: "Climate", value: "Seasons are reversed. December is summer, July is winter." },
    { label: "Winter (Jun\u2013Aug)", value: "Sydney 8\xB0C to 17\xB0C; Melbourne 6\xB0C to 14\xB0C", year: "2026", source: "Bureau of Meteorology", verified: false },
    { label: "Summer (Dec\u2013Feb)", value: "20\xB0C to 30\xB0C, hotter inland", year: "2026", source: "Bureau of Meteorology", verified: false },
    { label: "What to pack", value: "Sunscreen first. Melbourne needs layers all year." }
  ],
  popularSubjects: ["Information Technology", "Nursing and Health", "Business and Accounting", "Engineering", "Construction Management", "Social Work", "Hospitality Management", "Early Childhood Education"],
  universities: [
    { name: "University of Melbourne", city: "Melbourne", ranking: "Top 20 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Sydney", city: "Sydney", ranking: "Top 20 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Monash University", city: "Melbourne", ranking: "Top 40 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "RMIT University", city: "Melbourne", ranking: "Top 150 worldwide, strong in design and engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Tasmania", city: "Hobart", ranking: "Regional campus with extra post-study work time" },
    { name: "Central Queensland University", city: "Rockhampton", ranking: "Regional, wide range of vocational and degree pathways" },
    { name: "Charles Darwin University", city: "Darwin", ranking: "Regional, lower tuition and living costs" }
  ],
  costs: [
    { level: "VET Diploma", tuition: "AUD 10,000 \u2013 18,000 per year" },
    { level: "Bachelor's degree", tuition: "AUD 28,000 \u2013 48,000 per year" },
    { level: "Master's degree", tuition: "AUD 30,000 \u2013 50,000 per year" },
    { level: "PhD", tuition: "AUD 35,000 \u2013 45,000 per year", note: "Often waived with a research scholarship" }
  ],
  livingCost: { label: "Living cost", value: "AUD 1,800 \u2013 2,500 per month in Sydney and Melbourne; AUD 1,400 \u2013 1,900 in regional cities", year: "2026", source: "Department of Home Affairs living cost requirement and university estimates", verified: false },
  currency: { code: "AUD", name: "Australian Dollar" },
  visaName: "Student visa (subclass 500)",
  visaSteps: [
    { title: "1. Get your offer and accept it", body: "Apply to a CRICOS-registered provider and accept the offer in writing." },
    { title: "2. Pay the deposit and get the CoE", body: "The provider issues an electronic Confirmation of Enrolment after your first payment." },
    { title: "3. Arrange OSHC", body: "Overseas Student Health Cover must cover your whole visa period and is paid before you apply." },
    { title: "4. Write the Genuine Student statement", body: "You explain your study choice, your plan after the course, and your ties to Bangladesh. This is where most applications are won or lost." },
    { title: "5. Apply online through ImmiAccount", body: "Upload documents, do the medical with a panel clinic in Dhaka, and give biometrics if asked." }
  ],
  visaDocuments: ["Valid passport", "Confirmation of Enrolment (CoE)", "Genuine Student statement", "Academic transcripts and certificates", "IELTS, PTE or accepted English test result", "Evidence of funds for tuition, living costs and travel", "OSHC policy", "Health examination with a panel physician", "Sponsor documents and relationship proof", "Statement of financial capacity"],
  proofOfFunds: { label: "Proof of funds", value: "First year tuition, 12 months of living costs at the rate set by Home Affairs, and travel costs", year: "2026", source: "Department of Home Affairs", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 12 weeks from Bangladesh, longer in peak intake months", year: "2026", source: "Department of Home Affairs processing times", verified: false },
  intakes: [
    { name: "Semester 1", months: "February", applyBy: "Apply by August\u2013October", note: "The main intake." },
    { name: "Semester 2", months: "July", applyBy: "Apply by February\u2013April" },
    { name: "Trimester 3", months: "November", applyBy: "Apply by July\u2013August", note: "Offered by a smaller group of providers." }
  ],
  englishRequirement: "IELTS 6.0 overall with no band under 5.5 for most bachelor's programs, and 6.5 overall for master's. PTE Academic is widely accepted.",
  noIeltsOption: "Some providers accept a Medium of Instruction letter, but a Genuine Student assessment is far stronger with a test score. For Australia we recommend sitting IELTS or PTE.",
  scholarships: [
    { name: "University international merit scholarships", who: "Applicants with strong academic results", body: "Fee reductions of 10 to 50 percent, usually assessed automatically from your application." },
    { name: "Research Training Program", who: "Master's by research and PhD applicants", body: "Covers tuition and often pays a living stipend. You need a supervisor who agrees to take you." },
    { name: "Regional campus awards", who: "Students choosing regional campuses", body: "Extra fee reductions on top of the longer post-study work rights that regional study already brings." }
  ],
  jobSectors: ["Healthcare and aged care", "Information technology", "Construction and trades", "Accounting", "Early childhood education", "Agriculture and food processing"],
  partTimeWork: { label: "Part-time work", value: "48 hours per fortnight during term, unlimited in scheduled course breaks", year: "2026", source: "Department of Home Affairs", verified: false },
  postStudyWork: { label: "Post-study work", value: "Temporary Graduate visa (subclass 485) of 2 to 4 years depending on qualification and campus location", year: "2026", source: "Department of Home Affairs", verified: false },
  cities: [
    { name: "Melbourne", body: "The largest Bangladeshi community in Australia, and the widest choice of universities. Expect changeable weather." },
    { name: "Sydney", body: "The strongest job market and the highest rent. Share housing from day one." },
    { name: "Brisbane", body: "Warmer, cheaper than Sydney, and growing fast ahead of the 2032 Olympics." },
    { name: "Adelaide", body: "Classified regional for migration purposes, so you gain extra post-study work time and points." }
  ],
  studentLife: "Dhaka students land in Melbourne and Sydney with ready-made community support, including Bangladeshi grocers, mosques and student associations. Universities provide free English support, job boards and counselling. Fair Work rules protect your wage, so never accept cash-in-hand below the legal rate.",
  faqs: [
    { q: "How many hours can I work in Australia as a student?", a: "48 hours per fortnight during term, and unlimited hours in scheduled course breaks. Working beyond the limit puts your visa at risk." },
    { q: "What is the Genuine Student requirement?", a: "You explain in writing why you chose this course and provider, what you will do afterwards, and what ties you to Bangladesh. Weak or copied statements are the most common cause of refusal." },
    { q: "Is regional study worth it?", a: "For many students, yes. Regional campuses give you an extra year or two on the Temporary Graduate visa plus additional points for skilled migration, and rent is far lower." },
    { q: "How much money do I need to show?", a: "First year tuition, twelve months of living costs at the rate Home Affairs sets, and travel costs. The living-cost figure is updated periodically, so check the current amount." },
    { q: "Can I bring my spouse to Australia?", a: "Dependants can be included for some courses, mainly at master's by research and doctoral level. Rules have tightened, so confirm for your specific course before planning." },
    { q: "How long does a subclass 500 visa take?", a: "Usually 4 to 12 weeks from Bangladesh, and longer just before February and July. Apply early so a delay does not cost you the intake." }
  ],
  hubFacts: []
};

// lib/data/countries/malaysia.ts
var malaysia = {
  slug: "study-in-malaysia",
  name: "Malaysia",
  flag: "\u{1F1F2}\u{1F1FE}",
  region: "core",
  inHeader: true,
  blurb: "British and Australian degrees at a fraction of the cost, three hours from Dhaka.",
  intro: "Malaysia is where you study a UK or Australian degree without paying UK or Australian prices. Branch campuses of Monash, Nottingham and Heriot-Watt award the same certificate as the home campus. Living costs are close to Dhaka levels, the food is halal by default, and the flight is three hours.",
  whyCards: [
    { title: "The same degree, much cheaper", body: "Branch campuses award the identical UK or Australian qualification, usually at a third of the home-campus fee." },
    { title: "Easy to settle in", body: "Halal food everywhere, a large Muslim population, and English used widely in universities and business." },
    { title: "A stepping stone", body: "Many students complete two years in Malaysia and transfer to the UK or Australia for the final year." }
  ],
  education: [
    { label: "Universities", value: "20 public universities, over 400 private institutions and several foreign branch campuses", year: "2026", source: "Ministry of Higher Education Malaysia", verified: false },
    { label: "Degree types", value: "Foundation, Diploma, Bachelor, Master's, PhD" },
    { label: "Teaching language", value: "English for almost all international programs" },
    { label: "Intakes", value: "January, May and September, with some rolling monthly intakes" },
    { label: "Part-time work rule", value: "Up to 20 hours per week during breaks of 7 days or more, in approved sectors only", year: "2026", source: "Education Malaysia Global Services (EMGS)", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Kuala Lumpur" },
    { label: "Population", value: "About 35 million", year: "2026", source: "Department of Statistics Malaysia", verified: false },
    { label: "Currency", value: "Malaysian Ringgit (MYR)" },
    { label: "Official languages", value: "Malay, with English widely used" },
    { label: "Time difference with Bangladesh", value: "Kuala Lumpur is 2 hours ahead of Dhaka" }
  ],
  weather: [
    { label: "Climate", value: "Tropical all year. Very close to what you are used to in Bangladesh." },
    { label: "Temperature", value: "24\xB0C to 33\xB0C throughout the year", year: "2026", source: "Malaysian Meteorological Department", verified: false },
    { label: "Rain", value: "Afternoon rain is common; the monsoon is heavier on the east coast from November to February" },
    { label: "What to pack", value: "Light clothing and an umbrella. No winter gear needed." }
  ],
  popularSubjects: ["Business and Management", "Computer Science and IT", "Engineering", "Hospitality and Tourism", "Accounting and Finance", "Medicine and Allied Health", "Mass Communication", "Architecture"],
  universities: [
    { name: "Universiti Malaya", city: "Kuala Lumpur", ranking: "Top 70 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Monash University Malaysia", city: "Subang Jaya", ranking: "Australian branch campus, same degree as Melbourne" },
    { name: "University of Nottingham Malaysia", city: "Semenyih", ranking: "UK branch campus" },
    { name: "Taylor's University", city: "Subang Jaya", ranking: "Top private university, strong in hospitality", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Asia Pacific University (APU)", city: "Kuala Lumpur", ranking: "IT and computing focus, large Bangladeshi intake" },
    { name: "UCSI University", city: "Kuala Lumpur", ranking: "Broad program range with monthly intakes" }
  ],
  costs: [
    { level: "Foundation", tuition: "MYR 12,000 \u2013 25,000 for the year" },
    { level: "Diploma", tuition: "MYR 18,000 \u2013 35,000 for the full program" },
    { level: "Bachelor's degree", tuition: "MYR 25,000 \u2013 50,000 per year", note: "Branch campuses sit at the top of this range" },
    { level: "Master's degree", tuition: "MYR 25,000 \u2013 60,000 for the full program" }
  ],
  livingCost: { label: "Living cost", value: "MYR 1,500 \u2013 2,500 per month in Kuala Lumpur, less in Penang and Johor", year: "2026", source: "EMGS student cost guidance", verified: false },
  currency: { code: "MYR", name: "Malaysian Ringgit" },
  visaName: "Student Pass (processed through EMGS)",
  visaSteps: [
    { title: "1. Apply to the university", body: "Most private universities accept applications directly and respond within two weeks." },
    { title: "2. University applies to EMGS", body: "Education Malaysia Global Services handles the Student Pass application on your behalf once you accept the offer." },
    { title: "3. Medical screening", body: "A pre-arrival medical in Bangladesh, then a second screening within seven days of arriving in Malaysia." },
    { title: "4. Receive the Visa Approval Letter", body: "The VAL is emailed to you. You travel on it and the pass is endorsed in your passport after arrival." },
    { title: "5. Single Entry Visa if required", body: "Bangladeshi passport holders apply for the Single Entry Visa at the Malaysian High Commission in Dhaka before flying." }
  ],
  visaDocuments: ["Valid passport with at least 12 months remaining", "Offer letter from the institution", "Academic transcripts and certificates, attested where asked", "English test result or Medium of Instruction letter", "Pre-arrival medical report", "Bank statement showing funds", "Passport photographs on white background", "EMGS application and fee receipts"],
  proofOfFunds: { label: "Proof of funds", value: "Tuition for the first year plus living costs for the first year", year: "2026", source: "EMGS", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 8 weeks through EMGS", year: "2026", source: "EMGS", verified: false },
  intakes: [
    { name: "January", months: "January / February", applyBy: "Apply by October\u2013November" },
    { name: "May", months: "May / June", applyBy: "Apply by February\u2013March" },
    { name: "September", months: "September / October", applyBy: "Apply by June\u2013July", note: "The largest intake." }
  ],
  englishRequirement: "IELTS 5.0 to 6.0 depending on the program, or a Medium of Instruction letter at many private universities.",
  noIeltsOption: "Many Malaysian private universities accept a Medium of Instruction certificate from your previous institution, or place you in a short intensive English program instead.",
  scholarships: [
    { name: "University merit scholarships", who: "Students with strong HSC or Diploma results", body: "Private universities commonly cut 20 to 50 percent of tuition based on your GPA." },
    { name: "Malaysia International Scholarship (MIS)", who: "Master's and PhD applicants", body: "Government scholarship covering tuition and a monthly allowance. Competitive and limited in number." },
    { name: "Early-bird and sibling discounts", who: "Students who apply ahead of the intake", body: "Smaller reductions, but they stack with merit awards at several universities." }
  ],
  jobSectors: ["Information technology", "Manufacturing and electronics", "Oil, gas and engineering", "Hospitality and tourism", "Finance and shared services", "Logistics"],
  partTimeWork: { label: "Part-time work", value: "Up to 20 hours per week during semester breaks of 7 days or more, in approved sectors", year: "2026", source: "EMGS", verified: false },
  postStudyWork: { label: "Post-study work", value: "No general post-study work visa. Graduates need an employer to sponsor an Employment Pass.", year: "2026", source: "Immigration Department of Malaysia", verified: false },
  cities: [
    { name: "Kuala Lumpur", body: "Most universities, most jobs, and the highest rent, which is still low by Western standards." },
    { name: "Subang Jaya and Petaling Jaya", body: "The student belt just outside KL, where Monash and Taylor's sit. Cheaper rooms and easy transport." },
    { name: "Penang", body: "Island living, an electronics manufacturing hub, and famously good food." },
    { name: "Johor Bahru", body: "Across the bridge from Singapore, with EduCity branch campuses and lower costs." }
  ],
  studentLife: "This is the easiest adjustment of any destination on this site. Halal food is the default, Friday prayers are standard, and the Bangladeshi community is large. Most students live in shared condominiums near campus with a shuttle bus.",
  faqs: [
    { q: "Is a Malaysian degree recognised in Bangladesh?", a: "Yes, and a branch campus degree from Monash, Nottingham or Heriot-Watt is the same certificate as the home campus awards. Check that your chosen institution is registered with the Ministry of Higher Education." },
    { q: "Can I work while studying in Malaysia?", a: "Only during semester breaks of seven days or more, up to 20 hours a week, and only in approved sectors such as restaurants and retail. Do not plan to cover your fees with part-time work." },
    { q: "Can I transfer from Malaysia to the UK or Australia?", a: "Yes, and many students plan it that way. Twinning and 2+1 programs let you finish the final year at the home campus and receive the same degree." },
    { q: "Do I need IELTS for Malaysia?", a: "Often not. Many private universities accept a Medium of Instruction letter or place you in a short English program. Branch campuses usually do want IELTS." },
    { q: "How much does it cost in total per year?", a: "For most private universities, budget tuition plus MYR 18,000 to 30,000 a year for living. That total is usually well under half the equivalent in Australia." },
    { q: "Can I stay and work after graduating?", a: "There is no automatic post-study work visa. You need an employer to sponsor an Employment Pass, which is realistic in IT, engineering and shared services." }
  ],
  hubFacts: []
};

// lib/data/countries/new-zealand.ts
var newZealand = {
  slug: "study-in-new-zealand",
  name: "New Zealand",
  flag: "\u{1F1F3}\u{1F1FF}",
  region: "core",
  inHeader: true,
  blurb: "Small class sizes, a three-year post-study work visa, and open dependant work rights.",
  intro: "New Zealand takes fewer international students than Australia, so classes are smaller and attention is closer. All eight universities rank in the world's top 500. A master's can earn you a three-year post-study work visa, and partners of some students can work full time.",
  whyCards: [
    { title: "Three years of post-study work", body: "A Level 7 bachelor's or higher in an eligible field leads to a Post Study Work Visa of up to three years." },
    { title: "All eight universities rank well", body: "Every public university in New Zealand sits in the global top 500, so there is no weak option." },
    { title: "Partner and children benefits", body: "Partners of students in certain programs can apply for an open work visa, and school-age children can study at domestic fee rates." }
  ],
  education: [
    { label: "Universities and institutes", value: "8 universities plus Te P\u016Bkenga institutes of technology", year: "2026", source: "Education New Zealand", verified: false },
    { label: "Degree types", value: "Certificate, Diploma, Bachelor, Postgraduate Diploma, Master's, PhD" },
    { label: "Teaching language", value: "English" },
    { label: "Intakes", value: "February and July, with some November starts" },
    { label: "Part-time work rule", value: "Up to 20 hours per week during term for eligible students", year: "2026", source: "Immigration New Zealand", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Wellington" },
    { label: "Population", value: "About 5.3 million", year: "2026", source: "Stats NZ", verified: false },
    { label: "Currency", value: "New Zealand Dollar (NZD)" },
    { label: "Official languages", value: "English, M\u0101ori and New Zealand Sign Language" },
    { label: "Time difference with Bangladesh", value: "Auckland is 7 hours ahead of Dhaka, 6 during daylight saving" }
  ],
  weather: [
    { label: "Climate", value: "Mild and maritime, with reversed seasons. Rarely extreme in either direction." },
    { label: "Winter (Jun\u2013Aug)", value: "Auckland 8\xB0C to 15\xB0C; Dunedin colder", year: "2026", source: "MetService / NIWA", verified: false },
    { label: "Summer (Dec\u2013Feb)", value: "16\xB0C to 25\xB0C", year: "2026", source: "MetService / NIWA", verified: false },
    { label: "What to pack", value: "Layers and a waterproof jacket. Houses are less heated than you expect." }
  ],
  popularSubjects: ["Information Technology", "Business and Management", "Engineering", "Agriculture and Food Science", "Nursing and Health", "Construction", "Hospitality", "Environmental Science"],
  universities: [
    { name: "University of Auckland", city: "Auckland", ranking: "Top 70 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Otago", city: "Dunedin", ranking: "Top 220 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Victoria University of Wellington", city: "Wellington", ranking: "Top 250 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Canterbury", city: "Christchurch", ranking: "Top 270 worldwide, strong engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Massey University", city: "Palmerston North", ranking: "Agriculture and aviation strengths" },
    { name: "Auckland University of Technology", city: "Auckland", ranking: "Applied and industry-linked programs" }
  ],
  costs: [
    { level: "Diploma (Level 5\u20136)", tuition: "NZD 18,000 \u2013 24,000 per year" },
    { level: "Bachelor's degree", tuition: "NZD 25,000 \u2013 38,000 per year" },
    { level: "Master's degree", tuition: "NZD 28,000 \u2013 45,000 per year" },
    { level: "PhD", tuition: "NZD 7,000 \u2013 9,000 per year", note: "International PhD students pay domestic fees" }
  ],
  livingCost: { label: "Living cost", value: "NZD 1,500 \u2013 2,000 per month in Auckland; less in Dunedin and Palmerston North", year: "2026", source: "Immigration New Zealand funds requirement and university estimates", verified: false },
  currency: { code: "NZD", name: "New Zealand Dollar" },
  visaName: "Fee Paying Student Visa",
  visaSteps: [
    { title: "1. Get an Offer of Place", body: "Apply to an NZQA-approved provider and receive a formal Offer of Place." },
    { title: "2. Pay tuition and get the receipt", body: "Immigration New Zealand wants proof the fee has been paid or that it is held in a trust account." },
    { title: "3. Gather funds evidence", body: "Show living costs for each year of study, plus a return ticket or the funds to buy one." },
    { title: "4. Medical and police certificates", body: "A full medical is required for stays over 12 months, along with a police clearance certificate." },
    { title: "5. Apply online", body: "Submit through the Immigration New Zealand portal and respond quickly to any request for more information." }
  ],
  visaDocuments: ["Valid passport", "Offer of Place from an approved provider", "Tuition fee receipt or trust account confirmation", "Evidence of living funds for each year", "Academic transcripts and certificates", "IELTS or accepted English test result", "Medical and chest X-ray certificates", "Police clearance certificate", "Statement of purpose", "Evidence of accommodation arrangements"],
  proofOfFunds: { label: "Proof of funds", value: "Living costs for each year of study plus tuition, at the rate set by Immigration New Zealand", year: "2026", source: "Immigration New Zealand", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 10 weeks from Bangladesh", year: "2026", source: "Immigration New Zealand processing times", verified: false },
  intakes: [
    { name: "Semester 1", months: "February", applyBy: "Apply by September\u2013November", note: "The main intake." },
    { name: "Semester 2", months: "July", applyBy: "Apply by March\u2013April" },
    { name: "November", months: "November", applyBy: "Apply by July\u2013August", note: "Offered mainly by institutes of technology." }
  ],
  englishRequirement: "IELTS 6.0 overall with no band under 5.5 for bachelor's programs, and 6.5 overall for master's. PTE Academic accepted.",
  scholarships: [
    { name: "New Zealand Excellence Awards", who: "Applicants to participating universities", body: "Partial tuition awards offered to students from selected countries, announced annually." },
    { name: "University international scholarships", who: "Strong academic applicants", body: "Fee reductions of NZD 5,000 to 15,000, usually assessed from your application." },
    { name: "Doctoral scholarships", who: "PhD applicants", body: "PhD students already pay domestic fees, and many receive a living stipend on top from their department." }
  ],
  jobSectors: ["Information technology", "Construction and infrastructure", "Healthcare", "Agriculture and horticulture", "Tourism and hospitality", "Engineering"],
  partTimeWork: { label: "Part-time work", value: "Up to 20 hours per week during term, full time in scheduled breaks, for eligible students", year: "2026", source: "Immigration New Zealand", verified: false },
  postStudyWork: { label: "Post-study work", value: "Post Study Work Visa of up to 3 years after an eligible Level 7 degree or higher", year: "2026", source: "Immigration New Zealand", verified: false },
  cities: [
    { name: "Auckland", body: "A third of the country lives here. Most jobs, highest rent, largest Bangladeshi community." },
    { name: "Wellington", body: "Government, tech and film. Compact, walkable and windy." },
    { name: "Christchurch", body: "Rebuilt and growing, with engineering and construction work for graduates." },
    { name: "Dunedin", body: "A true student town built around Otago, with the lowest living costs of the four." }
  ],
  studentLife: "New Zealand campuses are small enough that staff know your name. There is a Bangladeshi community in Auckland and Wellington with regular events. Halal meat is available in the main cities. Houses are often poorly insulated, so budget for heating in winter.",
  faqs: [
    { q: "Can my partner work in New Zealand while I study?", a: "Partners of students in some master's and doctoral programs, and in occupations on the skills lists, can apply for an open work visa. Check whether your specific course qualifies before planning." },
    { q: "How long can I stay after graduating?", a: "Up to three years on a Post Study Work Visa after an eligible Level 7 bachelor's degree or higher. The length and eligibility depend on your qualification and field." },
    { q: "Is New Zealand cheaper than Australia?", a: "Tuition is usually a little lower and rent outside Auckland is well below Sydney or Melbourne. Auckland itself is not cheap." },
    { q: "Why is PhD study so inexpensive?", a: "International PhD students pay the same fees as domestic students, which puts a doctorate within reach for far less than in most countries." },
    { q: "How much money must I show for the visa?", a: "Living costs for each year of study at the rate Immigration New Zealand sets, plus tuition and return travel. The rate is reviewed periodically, so confirm the current figure." },
    { q: "Which intake should I target?", a: "February has the widest choice of programs. July works well if your documents or English test are not ready in time." }
  ],
  hubFacts: []
};

// lib/data/countries/uk.ts
var uk = {
  slug: "study-in-uk",
  name: "UK",
  theName: "the UK",
  flag: "\u{1F1EC}\u{1F1E7}",
  region: "core",
  inHeader: true,
  blurb: "One-year master's degrees, two years of post-study work, and names employers know.",
  intro: "A UK master's takes one year, not two, so you finish and start earning sooner. The Graduate Route lets you stay and work for two years after you finish. The trade-off is higher tuition and stricter financial evidence than most destinations.",
  whyCards: [
    { title: "One-year master's", body: "You pay one year of tuition and one year of living costs instead of two. For most students that is the single biggest saving available anywhere." },
    { title: "Graduate Route", body: "Stay and work for two years after you finish, in any job, without needing a sponsor first." },
    { title: "Degrees that carry weight", body: "UK qualifications are recognised across the Gulf, Europe and South Asia, which matters if you plan to return." }
  ],
  education: [
    { label: "Universities", value: "Around 160 recognised universities", year: "2026", source: "Universities UK", verified: false },
    { label: "Degree types", value: "Foundation, Bachelor (3 years), Master's (1 year), PhD" },
    { label: "Teaching language", value: "English" },
    { label: "Intakes", value: "September, January, and May at some universities" },
    { label: "Part-time work rule", value: "20 hours per week during term for degree-level students", year: "2026", source: "UK Home Office", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "London" },
    { label: "Population", value: "About 69 million", year: "2026", source: "Office for National Statistics", verified: false },
    { label: "Currency", value: "Pound Sterling (GBP)" },
    { label: "Official language", value: "English" },
    { label: "Time difference with Bangladesh", value: "London is 6 hours behind Dhaka" }
  ],
  weather: [
    { label: "Climate", value: "Mild and wet. Rarely very cold, rarely very hot, often grey." },
    { label: "Winter (Dec\u2013Feb)", value: "2\xB0C to 8\xB0C in most cities", year: "2026", source: "Met Office", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "15\xB0C to 23\xB0C", year: "2026", source: "Met Office", verified: false },
    { label: "What to pack", value: "A waterproof jacket matters more than a heavy coat." }
  ],
  popularSubjects: ["Business and Management", "Computer Science and IT", "Public Health", "Engineering", "Accounting and Finance", "Law", "Nursing", "Data Science"],
  universities: [
    { name: "University of Oxford", city: "Oxford", ranking: "Top 5 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Imperial College London", city: "London", ranking: "Top 5 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Manchester", city: "Manchester", ranking: "Top 40 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Glasgow", city: "Glasgow", ranking: "Top 80 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Coventry University", city: "Coventry", ranking: "Large international intake, January and May starts" },
    { name: "University of Hertfordshire", city: "Hatfield", ranking: "Popular with Bangladeshi master's students" },
    { name: "Teesside University", city: "Middlesbrough", ranking: "Lower tuition and living costs than the south" }
  ],
  costs: [
    { level: "Foundation year", tuition: "GBP 11,000 \u2013 16,000 per year" },
    { level: "Bachelor's degree", tuition: "GBP 14,000 \u2013 26,000 per year" },
    { level: "Master's degree", tuition: "GBP 14,000 \u2013 30,000 for the full year", note: "One year, so this is the total, not per year" }
  ],
  livingCost: { label: "Living cost", value: "GBP 1,100 \u2013 1,500 per month in London; GBP 800 \u2013 1,100 outside London", year: "2026", source: "UKCISA and Home Office maintenance rates", verified: false },
  currency: { code: "GBP", name: "Pound Sterling" },
  visaName: "Student visa (formerly Tier 4)",
  visaSteps: [
    { title: "1. Get an unconditional offer", body: "Meet every condition on your offer letter, including English and academic documents." },
    { title: "2. Pay the deposit and get your CAS", body: "The university issues a Confirmation of Acceptance for Studies with a reference number you need for the visa." },
    { title: "3. Hold the maintenance funds", body: "Your funds must sit in an acceptable account for 28 consecutive days, and the closing balance must be dated within 31 days of applying." },
    { title: "4. Pay the Immigration Health Surcharge", body: "Paid per year of your visa. This gives you NHS access." },
    { title: "5. Apply online and attend the visa centre", body: "Submit biometrics and documents in Dhaka, then collect your decision." }
  ],
  visaDocuments: ["Valid passport", "CAS from a licensed sponsor", "Academic transcripts and certificates", "IELTS for UKVI or an accepted English test", "28-day bank statement meeting maintenance requirements", "Tuberculosis test certificate from an approved clinic", "Immigration Health Surcharge payment receipt", "Sponsor letter and relationship documents where funds are not your own"],
  proofOfFunds: { label: "Proof of funds", value: "Course fees for the first year plus 9 months of living costs, held for 28 consecutive days", year: "2026", source: "UK Home Office Student route guidance", verified: false },
  processingTime: { label: "Processing time", value: "Typically 3 weeks under standard service from Bangladesh", year: "2026", source: "UK Home Office", verified: false },
  intakes: [
    { name: "September", months: "September", applyBy: "Apply by March\u2013June", note: "The main intake, widest program choice." },
    { name: "January", months: "January", applyBy: "Apply by August\u2013October", note: "Popular with Bangladeshi master's students." },
    { name: "May", months: "May", applyBy: "Apply by January\u2013February", note: "Offered by a smaller group of universities." }
  ],
  englishRequirement: "IELTS for UKVI, usually 6.0 overall with 5.5 in each band for undergraduate and 6.5 overall for master's. PTE Academic UKVI is accepted by many universities.",
  noIeltsOption: "Some universities accept a Medium of Instruction letter or their own online English test for applicants from Bangladesh. The university must be allowed to do this under its sponsor licence, so confirm before you rely on it.",
  scholarships: [
    { name: "Chevening Scholarship", who: "Applicants with at least two years of work experience", body: "Fully funded master's scholarship from the UK government, including tuition, living costs and flights. Applications open around August." },
    { name: "University international awards", who: "Most self-funded students", body: "Partial fee waivers of GBP 2,000 to 6,000, often automatic on your academic score. Ask us which universities apply them without a separate form." },
    { name: "Commonwealth Scholarships", who: "Master's and PhD applicants in development-related fields", body: "Fully funded and highly competitive, with its own application cycle." }
  ],
  jobSectors: ["Health and social care", "Information technology", "Accounting and finance", "Logistics", "Hospitality", "Education"],
  partTimeWork: { label: "Part-time work", value: "20 hours per week during term, full time in vacation, for degree-level students", year: "2026", source: "UK Home Office", verified: false },
  postStudyWork: { label: "Post-study work", value: "Graduate Route of 2 years after a bachelor's or master's, 3 years after a PhD", year: "2026", source: "UK Home Office", verified: false },
  cities: [
    { name: "London", body: "The most jobs and the highest rent in the country. Budget at least GBP 1,100 a month before tuition." },
    { name: "Manchester", body: "Large student population, strong media and tech employers, rent well below London." },
    { name: "Birmingham", body: "Central, well connected, and home to a large Bangladeshi community." },
    { name: "Glasgow", body: "Lower living costs and Scottish universities with strong research reputations." }
  ],
  studentLife: "Most universities run a Bangladeshi or South Asian society, and halal food is easy to find in London, Birmingham, Manchester and Luton. Student unions handle housing advice and part-time job boards. Register with a GP in your first month.",
  faqs: [
    { q: "How much bank balance do I need for a UK student visa?", a: "Your first year tuition minus any deposit paid, plus living costs for 9 months. The money must sit in an acceptable account for 28 consecutive days, and your statement must be dated within 31 days of applying." },
    { q: "Can I study in the UK without IELTS?", a: "Some universities accept a Medium of Instruction letter or their own English test for Bangladeshi applicants. It depends on the university's sponsor licence, so confirm it in writing before you skip the test." },
    { q: "Is a one-year master's respected?", a: "Yes. The one-year master's is the standard UK format and employers both in the UK and in Bangladesh treat it as a full postgraduate degree." },
    { q: "What is the Graduate Route?", a: "A post-study visa that lets you work in any job for two years after a bachelor's or master's, without a sponsor. You apply from inside the UK before your student visa ends." },
    { q: "Can I bring my family on a UK student visa?", a: "Dependants are now limited to students on research postgraduate programs and government-sponsored courses. Taught master's students generally cannot bring dependants." },
    { q: "Which intake should I choose, September or January?", a: "September has the widest program choice and most scholarship money. January works well if your documents or IELTS are not ready, and competition for places is slightly lower." }
  ],
  hubFacts: []
};

// lib/data/countries/norway.ts
var norway = {
  slug: "study-in-norway",
  name: "Norway",
  flag: "\u{1F1F3}\u{1F1F4}",
  region: "europe",
  inHeader: false,
  blurb: "Small cohorts, English-taught master's programs, and some of Europe's highest graduate wages.",
  intro: "Norway is expensive to live in and pays accordingly. Public universities now charge tuition to non-EU students, so the old free-study route has closed, but class sizes are small and the research funding is strong. Part-time work pays well enough to matter.",
  whyCards: [
    { title: "High wages, even part time", body: "Norwegian minimum pay levels are among the highest in Europe, so 20 hours a week covers a real share of your costs." },
    { title: "English-taught master's programs", body: "Most master's degrees at the big universities are taught entirely in English, especially in engineering and marine science." },
    { title: "Safe and well organised", body: "Low crime, reliable public services, and universities that take student welfare seriously." }
  ],
  education: [
    { label: "Universities", value: "10 universities and a number of university colleges", year: "2026", source: "Norwegian Directorate for Higher Education and Skills", verified: false },
    { label: "Degree types", value: "Bachelor (3 years), Master's (2 years), PhD" },
    { label: "Teaching language", value: "Norwegian at bachelor level; English for most master's programs" },
    { label: "Intakes", value: "August, with limited January entry" },
    { label: "Part-time work rule", value: "Up to 20 hours per week during term", year: "2026", source: "UDI (Norwegian Directorate of Immigration)", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Oslo" },
    { label: "Population", value: "About 5.6 million", year: "2026", source: "Statistics Norway", verified: false },
    { label: "Currency", value: "Norwegian Krone (NOK)" },
    { label: "Official language", value: "Norwegian" },
    { label: "Time difference with Bangladesh", value: "Oslo is 5 hours behind Dhaka, 4 in summer time" }
  ],
  weather: [
    { label: "Climate", value: "Cold winters with limited daylight, mild summers with very long days." },
    { label: "Winter (Dec\u2013Feb)", value: "Oslo \u22127\xB0C to 0\xB0C; darker and colder further north", year: "2026", source: "Norwegian Meteorological Institute", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "13\xB0C to 22\xB0C with daylight until late evening", year: "2026", source: "Norwegian Meteorological Institute", verified: false },
    { label: "What to pack", value: "Serious winter gear and a vitamin D supplement for the dark months." }
  ],
  popularSubjects: ["Renewable Energy", "Marine and Offshore Engineering", "Computer Science", "Environmental Science", "Business and Economics", "Public Health", "Data Science"],
  universities: [
    { name: "University of Oslo", city: "Oslo", ranking: "Top 120 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "NTNU", city: "Trondheim", ranking: "Top 300 worldwide, engineering focus", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Bergen", city: "Bergen", ranking: "Top 300 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "UiT The Arctic University of Norway", city: "Troms\xF8", ranking: "Arctic and marine research" },
    { name: "University of Stavanger", city: "Stavanger", ranking: "Energy and petroleum engineering" }
  ],
  costs: [
    { level: "Public university, non-EU student", tuition: "NOK 130,000 \u2013 400,000 per year depending on program", note: "Tuition for non-EU students was introduced in 2023; check the exact figure with the university" },
    { level: "Semester fee", tuition: "NOK 600 \u2013 800 per semester", note: "Covers student welfare services and the exam fee" }
  ],
  livingCost: { label: "Living cost", value: "NOK 12,000 \u2013 16,000 per month, higher in Oslo", year: "2026", source: "UDI maintenance requirement and university estimates", verified: false },
  currency: { code: "NOK", name: "Norwegian Krone" },
  visaName: "Student residence permit",
  visaSteps: [
    { title: "1. Secure admission", body: "Apply directly to the university. Deadlines for non-EU applicants are early, often December to February for an August start." },
    { title: "2. Transfer funds to the university account", body: "You must show the full maintenance amount, usually deposited into a Norwegian university deposit account." },
    { title: "3. Arrange accommodation", body: "A signed housing contract is part of the application, so apply for student housing as soon as you are admitted." },
    { title: "4. Apply through the Norwegian portal", body: "Submit online, pay the fee, then book an appointment at the VFS centre or the embassy handling Bangladesh." },
    { title: "5. Register after arrival", body: "Report to the police within the required period and collect your residence card." }
  ],
  visaDocuments: ["Valid passport", "Admission letter from a Norwegian institution", "Proof of maintenance funds in an approved account", "Accommodation contract", "Academic transcripts and certificates", "IELTS or accepted English test result", "Completed application and fee receipt", "Passport photographs"],
  proofOfFunds: { label: "Proof of funds", value: "Full maintenance for one academic year, set annually by UDI and usually held in a Norwegian deposit account", year: "2026", source: "UDI", verified: false },
  processingTime: { label: "Processing time", value: "Typically 8 to 12 weeks, sometimes longer", year: "2026", source: "UDI", verified: false },
  intakes: [
    { name: "Autumn", months: "August", applyBy: "Apply by December\u2013February", note: "The main and in most cases the only intake for non-EU students." },
    { name: "Spring", months: "January", applyBy: "Apply by September", note: "Very limited program choice." }
  ],
  englishRequirement: "IELTS 6.5 overall with no band under 5.5 for most master's programs.",
  scholarships: [
    { name: "University tuition waivers", who: "Selected non-EU master's applicants", body: "Several universities set aside waivers for students from developing countries. Numbers are small and competition is high." },
    { name: "Quota-style partnership awards", who: "Applicants through institutional partnerships", body: "Some programs fund students through research or development partnerships. Ask the department directly." },
    { name: "Erasmus+ joint master's", who: "Applicants to joint European programs", body: "Fully funded places at Norwegian universities within joint degrees." }
  ],
  jobSectors: ["Energy and renewables", "Maritime and offshore", "Information technology", "Healthcare", "Engineering", "Research"],
  partTimeWork: { label: "Part-time work", value: "Up to 20 hours per week during term, full time in holidays", year: "2026", source: "UDI", verified: false },
  postStudyWork: { label: "Post-study work", value: "Job-seeker residence permit for up to one year after graduation", year: "2026", source: "UDI", verified: false },
  cities: [
    { name: "Oslo", body: "The capital and the job market, with the highest rent in the country." },
    { name: "Trondheim", body: "A student city built around NTNU, cheaper than Oslo and strong in engineering." },
    { name: "Bergen", body: "Coastal and famously rainy, with marine and energy research." },
    { name: "Stavanger", body: "The energy capital, where petroleum and renewables employers sit." }
  ],
  studentLife: "Student welfare organisations run subsidised housing, health services and gyms. Groceries are expensive, so students cook at home and buy in bulk. Winter darkness is a genuine adjustment; universities run support programs for it.",
  faqs: [
    { q: "Is study in Norway still free?", a: "Not for non-EU students. Tuition for students outside the EU and EEA was introduced in 2023. Check the exact fee with the university, as it varies widely by program." },
    { q: "How much money do I need to show?", a: "A full year of maintenance set annually by UDI, usually deposited into a Norwegian university account. Confirm the current figure before you transfer." },
    { q: "Do I need Norwegian?", a: "Not for an English-taught master's, but part-time work and most graduate jobs expect it. Free or cheap language courses are available at the universities." },
    { q: "Can I work enough to cover my costs?", a: "Part-time wages are high, but so are rent and food. Twenty hours a week helps substantially; it does not replace funding." },
    { q: "Can I stay after I graduate?", a: "Yes, you can apply for a job-seeker permit for up to a year and convert it to a work permit once hired." }
  ],
  hubFacts: ["Tuition now applies to non-EU students", "Living cost NOK 12,000\u201316,000/month", "August intake", "English-taught master's programs", "1-year job-seeker permit"]
};

// lib/data/countries/finland.ts
var finland = {
  slug: "study-in-finland",
  name: "Finland",
  flag: "\u{1F1EB}\u{1F1EE}",
  region: "europe",
  inHeader: false,
  blurb: "Generous scholarships that cut tuition by half or more, and a two-year post-study residence permit.",
  intro: "Finnish universities charge tuition to non-EU students but hand most of it back as scholarships, often 50 to 100 percent. Applications run through a single national portal with fixed January deadlines. After graduating you can stay two years to look for work.",
  whyCards: [
    { title: "Scholarships are the norm", body: "Most universities award 50 to 100 percent tuition scholarships to admitted international students, decided with your admission." },
    { title: "One application, several universities", body: "Studyinfo.fi lets you apply to multiple programs in one round, with a single set of documents." },
    { title: "Two years to find work", body: "A post-study residence permit of two years, in a country short of engineers and IT graduates." }
  ],
  education: [
    { label: "Universities", value: "13 universities and 22 universities of applied sciences", year: "2026", source: "Finnish National Agency for Education", verified: false },
    { label: "Degree types", value: "Bachelor (3\u20134 years), Master's (2 years), PhD" },
    { label: "Teaching language", value: "Finnish and Swedish, with a wide range of English-taught degrees" },
    { label: "Intakes", value: "August (main) and January (limited)" },
    { label: "Part-time work rule", value: "Up to 30 hours per week on average", year: "2026", source: "Finnish Immigration Service (Migri)", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Helsinki" },
    { label: "Population", value: "About 5.6 million", year: "2026", source: "Statistics Finland", verified: false },
    { label: "Currency", value: "Euro (EUR)" },
    { label: "Official languages", value: "Finnish and Swedish" },
    { label: "Time difference with Bangladesh", value: "Helsinki is 4 hours behind Dhaka, 3 in summer time" }
  ],
  weather: [
    { label: "Climate", value: "Long cold winters with short daylight, mild bright summers." },
    { label: "Winter (Dec\u2013Feb)", value: "\u221210\xB0C to \u22122\xB0C in Helsinki, colder in Lapland", year: "2026", source: "Finnish Meteorological Institute", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "15\xB0C to 23\xB0C with very long days", year: "2026", source: "Finnish Meteorological Institute", verified: false },
    { label: "What to pack", value: "Proper winter clothing bought locally, and patience for the dark months." }
  ],
  popularSubjects: ["Information Technology", "Software Engineering", "Business and International Trade", "Nursing", "Environmental Engineering", "Game Design", "Data Science"],
  universities: [
    { name: "University of Helsinki", city: "Helsinki", ranking: "Top 120 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Aalto University", city: "Espoo", ranking: "Top 120 worldwide, design and engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Turku", city: "Turku", ranking: "Top 350 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Tampere University", city: "Tampere", ranking: "Engineering and health technology" },
    { name: "LAB University of Applied Sciences", city: "Lahti", ranking: "Applied programs with industry placements" }
  ],
  costs: [
    { level: "Bachelor's degree (non-EU)", tuition: "EUR 8,000 \u2013 12,000 per year before scholarship" },
    { level: "Master's degree (non-EU)", tuition: "EUR 10,000 \u2013 18,000 per year before scholarship", note: "Most admitted students receive a 50\u2013100% scholarship" },
    { level: "PhD", tuition: "No tuition fee" }
  ],
  livingCost: { label: "Living cost", value: "EUR 700 \u2013 1,000 per month, lower outside Helsinki", year: "2026", source: "Migri income requirement and university estimates", verified: false },
  currency: { code: "EUR", name: "Euro" },
  visaName: "Residence permit for studies",
  visaSteps: [
    { title: "1. Apply through Studyinfo.fi", body: "The national portal opens in early January for the August intake, and the deadline is strict." },
    { title: "2. Sit the entrance exam or submit SAT scores", body: "Many programs require an online entrance test or accept SAT results instead." },
    { title: "3. Accept the offer and the scholarship", body: "Scholarship decisions arrive with admission. Accept within the stated window or you lose the place." },
    { title: "4. Pay tuition and show funds", body: "Pay the first instalment, then show the required income for living costs." },
    { title: "5. Apply for the residence permit", body: "Submit online through Enter Finland, then visit the VFS centre for identification." }
  ],
  visaDocuments: ["Valid passport", "Letter of admission", "Scholarship decision where applicable", "Proof of tuition payment", "Evidence of sufficient funds for living costs", "Comprehensive health insurance", "Academic transcripts and certificates", "IELTS or accepted English test result"],
  proofOfFunds: { label: "Proof of funds", value: "Sufficient funds for living costs for the permit period, at the rate set annually by Migri", year: "2026", source: "Finnish Immigration Service (Migri)", verified: false },
  processingTime: { label: "Processing time", value: "Typically 1 to 3 months after identification", year: "2026", source: "Migri", verified: false },
  intakes: [
    { name: "Autumn", months: "August / September", applyBy: "Apply in the January round", note: "The main intake. The application window is short." },
    { name: "Spring", months: "January", applyBy: "Apply in the September round", note: "Limited program choice." }
  ],
  englishRequirement: "IELTS 6.0 to 6.5, or an accepted entrance examination result.",
  scholarships: [
    { name: "University tuition fee scholarships", who: "Admitted non-EU students", body: "Commonly 50 or 100 percent of tuition, awarded with your admission decision. No separate application at most universities." },
    { name: "Living allowance top-ups", who: "Top-ranked admitted students", body: "Some universities add a modest living grant on top of a full fee waiver." },
    { name: "Doctoral positions", who: "PhD applicants", body: "Doctoral researchers are usually employed with a salary rather than paying fees." }
  ],
  jobSectors: ["Information technology and software", "Game development", "Healthcare and nursing", "Engineering", "Forestry and clean technology", "Logistics"],
  partTimeWork: { label: "Part-time work", value: "Up to 30 hours per week on average during studies", year: "2026", source: "Migri", verified: false },
  postStudyWork: { label: "Post-study work", value: "Two-year residence permit to seek work after graduation", year: "2026", source: "Migri", verified: false },
  cities: [
    { name: "Helsinki", body: "The capital, with the most jobs and the highest rent. Still cheaper than Oslo or Copenhagen." },
    { name: "Espoo", body: "Home to Aalto University and the technology corridor, connected to Helsinki by metro." },
    { name: "Tampere", body: "A large student city with engineering and health technology employers, and lower rent." },
    { name: "Turku", body: "Coastal, historic and compact, with a strong international student community." }
  ],
  studentLife: "Student unions provide subsidised meals, health services and housing, and student housing foundations offer some of the cheapest rooms in Europe. Finns are reserved but helpful once you ask. Darkness in December and January is the real challenge.",
  faqs: [
    { q: "Do I really get a scholarship in Finland?", a: "Most admitted non-EU students receive a tuition scholarship of 50 to 100 percent, decided together with admission. Treat it as likely but not guaranteed, and budget for living costs either way." },
    { q: "When do I apply?", a: "The main round for the August intake opens in early January and closes within weeks. Missing it means waiting a year, so prepare documents in the previous October." },
    { q: "Is there an entrance exam?", a: "Many programs use an online entrance test, and some accept SAT scores instead. Check the requirement for each program before you apply." },
    { q: "Can I work while studying?", a: "Yes, up to an average of 30 hours a week, which is more generous than most of Europe." },
    { q: "How long can I stay after graduating?", a: "Two years on a post-study residence permit while you look for work." }
  ],
  hubFacts: ["50\u2013100% tuition scholarships are common", "Living cost EUR 700\u20131,000/month", "January application round for August entry", "Up to 30 hours of work a week", "2-year post-study permit"]
};

// lib/data/countries/germany.ts
var germany = {
  slug: "study-in-germany",
  name: "Germany",
  flag: "\u{1F1E9}\u{1F1EA}",
  region: "europe",
  inHeader: false,
  blurb: "No tuition at public universities, an 18-month job-seeking visa, and Europe's biggest economy.",
  intro: "Public universities in Germany charge no tuition, including for Bangladeshi students. You pay a semester contribution of a few hundred euros and your living costs. The catch is the blocked account, which you must fund in full before the visa, and the competition for English-taught places.",
  whyCards: [
    { title: "No tuition at public universities", body: "Most public universities charge no tuition fee at all. You pay a semester contribution that also covers your public transport pass." },
    { title: "18 months to find a job", body: "After graduating you get an 18-month residence permit to look for work, which converts to a work permit or EU Blue Card once you are hired." },
    { title: "Engineering that hires", body: "German industry recruits engineering and IT graduates directly from campus, and a working knowledge of German opens far more doors." }
  ],
  education: [
    { label: "Universities", value: "Around 400 institutions, including Universities of Applied Sciences", year: "2026", source: "DAAD", verified: false },
    { label: "Degree types", value: "Bachelor (3 years), Master's (2 years), PhD, plus Studienkolleg preparation" },
    { label: "Teaching language", value: "German, with a growing number of English-taught master's programs" },
    { label: "Intakes", value: "Winter (October) and Summer (April)" },
    { label: "Part-time work rule", value: "120 full days or 240 half days per year", year: "2026", source: "German Federal Foreign Office", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Berlin" },
    { label: "Population", value: "About 84 million", year: "2026", source: "Destatis", verified: false },
    { label: "Currency", value: "Euro (EUR)" },
    { label: "Official language", value: "German" },
    { label: "Time difference with Bangladesh", value: "Berlin is 5 hours behind Dhaka, 4 in summer time" }
  ],
  weather: [
    { label: "Climate", value: "Four seasons, cold but not extreme in most of the country." },
    { label: "Winter (Dec\u2013Feb)", value: "\u22122\xB0C to 5\xB0C", year: "2026", source: "Deutscher Wetterdienst", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "15\xB0C to 26\xB0C", year: "2026", source: "Deutscher Wetterdienst", verified: false },
    { label: "What to pack", value: "A warm coat and waterproof shoes. Winters are grey more than they are severe." }
  ],
  popularSubjects: ["Mechanical Engineering", "Computer Science", "Electrical Engineering", "Automotive Engineering", "Data Science", "Renewable Energy", "Business Administration", "Architecture"],
  universities: [
    { name: "Technical University of Munich", city: "Munich", ranking: "Top 30 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "RWTH Aachen University", city: "Aachen", ranking: "Top 100 worldwide, engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Technical University of Berlin", city: "Berlin", ranking: "Top 150 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Stuttgart", city: "Stuttgart", ranking: "Strong automotive and mechanical engineering" },
    { name: "Hochschule Rhein-Waal", city: "Kleve", ranking: "University of Applied Sciences with English-taught bachelor's programs" }
  ],
  costs: [
    { level: "Public university (Bachelor or Master's)", tuition: "No tuition fee; semester contribution of EUR 150 \u2013 400 per semester", note: "Baden-W\xFCrttemberg charges non-EU students a fee, so check the state" },
    { level: "Private university", tuition: "EUR 10,000 \u2013 20,000 per year" },
    { level: "Studienkolleg (preparation year)", tuition: "Free at public Studienkollegs; EUR 5,000 \u2013 12,000 at private ones" }
  ],
  livingCost: { label: "Living cost", value: "EUR 850 \u2013 1,100 per month; Munich is the most expensive city", year: "2026", source: "DAAD and Studentenwerk estimates", verified: false },
  currency: { code: "EUR", name: "Euro" },
  visaName: "German National Visa for study (type D)",
  visaSteps: [
    { title: "1. Get admission", body: "Apply through uni-assist or directly to the university. Deadlines are strict and early: 15 July for winter, 15 January for summer at many universities." },
    { title: "2. Open a blocked account", body: "Deposit the full year's living costs into a blocked account with an approved provider. You withdraw it in monthly instalments after arrival." },
    { title: "3. Take out health insurance", body: "Public student health insurance is required and costs around EUR 120 a month." },
    { title: "4. Book the embassy appointment early", body: "Appointment slots at the German Embassy in Dhaka fill months ahead. Book as soon as you have admission." },
    { title: "5. Attend the interview", body: "Bring originals. Expect questions about your course choice and your plans after graduation." }
  ],
  visaDocuments: ["Valid passport", "University admission letter", "Blocked account confirmation", "Health insurance confirmation", "Academic transcripts and certificates, with APS certificate", "IELTS or TestDaF / DSH result as required by the program", "Motivation letter and CV", "Visa application forms and biometric photographs"],
  proofOfFunds: { label: "Proof of funds", value: "A blocked account covering one year of living costs, set annually by the Federal Foreign Office", year: "2026", source: "German Federal Foreign Office", verified: false },
  processingTime: { label: "Processing time", value: "Typically 6 to 12 weeks after the embassy appointment, excluding the wait for the appointment itself", year: "2026", source: "German Embassy Dhaka", verified: false },
  intakes: [
    { name: "Winter", months: "October", applyBy: "Apply by 15 July, often earlier", note: "The main intake with the most program choice." },
    { name: "Summer", months: "April", applyBy: "Apply by 15 January", note: "Fewer programs accept summer entry." }
  ],
  englishRequirement: "IELTS 6.0 to 6.5 for English-taught programs. German-taught programs need TestDaF 4 or DSH-2.",
  noIeltsOption: "A few universities accept a Medium of Instruction letter, but most require a test. Plan on IELTS.",
  scholarships: [
    { name: "DAAD Scholarships", who: "Master's and PhD applicants, often with work experience", body: "Covers a monthly stipend, travel and insurance. Application windows are fixed and early." },
    { name: "Deutschlandstipendium", who: "High-performing students already enrolled", body: "EUR 300 a month, half funded by private sponsors, awarded by the university." },
    { name: "Erasmus+ joint programs", who: "Master's applicants in partnered programs", body: "Full funding for joint degrees across several European universities." }
  ],
  jobSectors: ["Automotive and mechanical engineering", "Information technology", "Renewable energy", "Healthcare", "Logistics", "Finance"],
  partTimeWork: { label: "Part-time work", value: "120 full days or 240 half days per year", year: "2026", source: "German Federal Foreign Office", verified: false },
  postStudyWork: { label: "Post-study work", value: "18-month residence permit to seek work after graduation", year: "2026", source: "German Federal Foreign Office", verified: false },
  cities: [
    { name: "Berlin", body: "The biggest student city, with start-ups and the widest English-speaking job market." },
    { name: "Munich", body: "Highest salaries and highest rent. Automotive and engineering employers cluster here." },
    { name: "Aachen", body: "A small engineering town built around RWTH, with low rent and a big international intake." },
    { name: "Hamburg", body: "Port city with logistics, aviation and media work." }
  ],
  studentLife: "Student unions (Studentenwerk) run cheap canteens and subsidised halls, though halls fill fast so apply the day you are admitted. Learn basic German even for an English-taught course; it decides whether you get a part-time job. Halal shops are easy to find in Berlin, Hamburg and the Ruhr area.",
  faqs: [
    { q: "Is studying in Germany really free?", a: "Public universities charge no tuition fee in most states, but you pay a semester contribution of roughly EUR 150 to 400 and all of your living costs. Baden-W\xFCrttemberg charges non-EU students a tuition fee, so check the state." },
    { q: "What is a blocked account and how much goes in it?", a: "A German bank account you fund before the visa and draw from monthly after arrival. The amount covers one year of living costs and is set annually, so confirm the current figure before transferring." },
    { q: "Do I need German to study there?", a: "Not for an English-taught master's, but you need it for part-time work, internships and most graduate jobs. Start before you fly." },
    { q: "What is the APS certificate?", a: "A verification of your academic documents required for applicants from certain countries. Allow extra weeks for it in your timeline." },
    { q: "How early should I book the embassy appointment?", a: "Immediately after admission. Slots at the German Embassy in Dhaka are often booked out for months, and this is the most common reason students miss the intake." },
    { q: "Can I stay after I graduate?", a: "Yes, you get an 18-month residence permit to look for work. Once hired you move to a work permit or an EU Blue Card." }
  ],
  hubFacts: ["No tuition at public universities", "Living cost EUR 850\u20131,100/month", "October and April intakes", "Blocked account required", "18-month job-seeking permit"]
};

// lib/data/countries/lithuania.ts
var lithuania = {
  slug: "study-in-lithuania",
  name: "Lithuania",
  flag: "\u{1F1F1}\u{1F1F9}",
  region: "europe",
  inHeader: false,
  blurb: "Low tuition and low living costs inside the Schengen area, with English-taught degrees.",
  intro: "Lithuania is one of the cheapest ways into a European degree. Tuition runs well below Western Europe, living costs are modest, and programs in IT, business and engineering are taught in English. You get Schengen access and a one-year job search permit after graduation.",
  whyCards: [
    { title: "Low cost, full EU degree", body: "Tuition and rent are a fraction of Western Europe, and the degree carries the same recognition across the EU." },
    { title: "English-taught and growing", body: "Universities in Vilnius and Kaunas run full English-taught degrees in IT, business and engineering." },
    { title: "A growing tech sector", body: "Vilnius has become a fintech and IT hub, and graduates find work locally as well as elsewhere in the EU." }
  ],
  education: [
    { label: "Universities", value: "Around 20 universities and a number of colleges", year: "2026", source: "Study in Lithuania / Ministry of Education", verified: false },
    { label: "Degree types", value: "Bachelor (3\u20134 years), Master's (1.5\u20132 years), PhD" },
    { label: "Teaching language", value: "Lithuanian, with many English-taught programs" },
    { label: "Intakes", value: "September (main) and February (limited)" },
    { label: "Part-time work rule", value: "Up to 20 hours per week during term", year: "2026", source: "Migration Department of Lithuania", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Vilnius" },
    { label: "Population", value: "About 2.9 million", year: "2026", source: "Statistics Lithuania", verified: false },
    { label: "Currency", value: "Euro (EUR)" },
    { label: "Official language", value: "Lithuanian" },
    { label: "Time difference with Bangladesh", value: "Vilnius is 4 hours behind Dhaka, 3 in summer time" }
  ],
  weather: [
    { label: "Climate", value: "Cold winters, warm summers, four clear seasons." },
    { label: "Winter (Dec\u2013Feb)", value: "\u22126\xB0C to 1\xB0C", year: "2026", source: "Lithuanian Hydrometeorological Service", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "15\xB0C to 25\xB0C", year: "2026", source: "Lithuanian Hydrometeorological Service", verified: false },
    { label: "What to pack", value: "A warm coat and boots for the winter months." }
  ],
  popularSubjects: ["Information Technology", "Business and Management", "Aviation and Aeronautics", "Mechanical Engineering", "Finance", "Logistics", "Medicine"],
  universities: [
    { name: "Vilnius University", city: "Vilnius", ranking: "Top 450 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Kaunas University of Technology", city: "Kaunas", ranking: "Top 600 worldwide, engineering and IT", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Vilnius Gediminas Technical University", city: "Vilnius", ranking: "Engineering, aviation and construction" },
    { name: "Vytautas Magnus University", city: "Kaunas", ranking: "Broad English-taught program range" },
    { name: "Lithuanian University of Health Sciences", city: "Kaunas", ranking: "Medicine and dentistry in English" }
  ],
  costs: [
    { level: "Bachelor's degree", tuition: "EUR 2,500 \u2013 6,000 per year" },
    { level: "Master's degree", tuition: "EUR 3,000 \u2013 7,000 per year" },
    { level: "Medicine", tuition: "EUR 11,000 \u2013 15,000 per year" }
  ],
  livingCost: { label: "Living cost", value: "EUR 450 \u2013 700 per month", year: "2026", source: "Study in Lithuania estimates", verified: false },
  currency: { code: "EUR", name: "Euro" },
  visaName: "National visa (D) and temporary residence permit",
  visaSteps: [
    { title: "1. Apply to the university", body: "Apply directly or through the national portal. Non-EU deadlines are often in May or June for September." },
    { title: "2. Pay the first year tuition", body: "Most universities require the full first-year fee before issuing documents for the visa." },
    { title: "3. Get the mediation letter", body: "The university submits a mediation letter to the Migration Department confirming your enrolment." },
    { title: "4. Apply at the embassy handling Bangladesh", body: "Submit the national visa application with funds evidence and insurance." },
    { title: "5. Apply for the residence permit after arrival", body: "Convert the entry visa into a temporary residence permit within the required period." }
  ],
  visaDocuments: ["Valid passport", "Admission and mediation letter", "Proof of tuition payment", "Bank statement covering living costs", "Health insurance valid in Lithuania", "Academic transcripts and certificates, legalised", "IELTS or accepted English test result", "Accommodation confirmation"],
  proofOfFunds: { label: "Proof of funds", value: "Living costs for the period of study at the rate set by the Migration Department", year: "2026", source: "Migration Department of Lithuania", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 8 weeks for the national visa", year: "2026", source: "Migration Department of Lithuania", verified: false },
  intakes: [
    { name: "Autumn", months: "September", applyBy: "Apply by May\u2013June", note: "The main intake." },
    { name: "Spring", months: "February", applyBy: "Apply by November", note: "A smaller set of programs." }
  ],
  englishRequirement: "IELTS 5.5 to 6.0 for bachelor's and 6.0 to 6.5 for master's, depending on the program.",
  noIeltsOption: "Some universities accept an online English interview or a Medium of Instruction letter. Confirm in writing before relying on it.",
  scholarships: [
    { name: "State scholarships for non-EU students", who: "Applicants under bilateral agreements", body: "Lithuanian government awards covering tuition and a monthly stipend. Numbers are limited and deadlines are early." },
    { name: "University merit awards", who: "Students with strong academic records", body: "Partial tuition reductions, typically 10 to 50 percent, from individual universities." }
  ],
  jobSectors: ["Information technology and fintech", "Shared service centres", "Logistics", "Engineering and manufacturing", "Aviation maintenance", "Healthcare"],
  partTimeWork: { label: "Part-time work", value: "Up to 20 hours per week during term", year: "2026", source: "Migration Department of Lithuania", verified: false },
  postStudyWork: { label: "Post-study work", value: "Job search residence permit of up to 12 months after graduation", year: "2026", source: "Migration Department of Lithuania", verified: false },
  cities: [
    { name: "Vilnius", body: "The capital and the centre of the fintech and IT sector. Rent is the highest in the country but still low by EU standards." },
    { name: "Kaunas", body: "A technology and engineering city with a large student population and cheaper housing." },
    { name: "Klaip\u0117da", body: "The port city, with logistics, shipping and marine engineering." },
    { name: "\u0160iauliai", body: "Small, inexpensive, and home to aviation maintenance training." }
  ],
  studentLife: "Dormitories are cheap and most international students use them in the first year. The South Asian community is small but growing, and universities run international student societies. Winter is cold and dark, so budget for heating.",
  faqs: [
    { q: "Is a Lithuanian degree recognised across Europe?", a: "Yes. Lithuania is in the EU and the European Higher Education Area, so degrees are recognised across the bloc under the same framework as any other member state." },
    { q: "How much does a year really cost?", a: "For most programs, tuition of EUR 3,000 to 6,000 plus living costs of around EUR 6,000 a year. That total is well below Western Europe." },
    { q: "Can I travel in the Schengen area?", a: "Yes, your residence permit lets you travel within the Schengen zone for short stays, subject to the standard limits." },
    { q: "Do I need IELTS?", a: "Usually yes, 5.5 to 6.5 depending on the program, though some universities accept an online interview or a Medium of Instruction letter." },
    { q: "Can I stay and work after graduating?", a: "You can apply for a job search permit for up to twelve months, and convert it once you are employed." }
  ],
  hubFacts: ["Tuition EUR 2,500\u20137,000/year", "Living cost EUR 450\u2013700/month", "September and February intakes", "20 hours of work a week", "12-month job search permit"]
};

// lib/data/countries/hungary.ts
var hungary = {
  slug: "study-in-hungary",
  name: "Hungary",
  flag: "\u{1F1ED}\u{1F1FA}",
  region: "europe",
  inHeader: false,
  blurb: "Affordable EU degrees, a large state scholarship scheme, and medicine taught in English.",
  intro: "Hungary is best known to Bangladeshi students for two things: the Stipendium Hungaricum scholarship, which covers tuition and pays a monthly allowance, and medical degrees taught in English. Tuition for self-funded students is modest and Budapest is cheap by EU standards.",
  whyCards: [
    { title: "Stipendium Hungaricum", body: "A state scholarship that covers tuition, pays a monthly stipend and contributes to accommodation. Bangladesh is a partner country." },
    { title: "Medicine in English", body: "Hungarian medical universities have taught international students in English for decades, and the degrees are recognised across the EU." },
    { title: "Low cost of living", body: "Budapest costs far less than Vienna or Berlin while sitting two hours from both." }
  ],
  education: [
    { label: "Universities", value: "Around 60 higher education institutions", year: "2026", source: "Tempus Public Foundation", verified: false },
    { label: "Degree types", value: "Bachelor (3\u20134 years), Master's (2 years), one-tier Medicine (6 years), PhD" },
    { label: "Teaching language", value: "Hungarian, with many English-taught programs" },
    { label: "Intakes", value: "September (main) and February (limited)" },
    { label: "Part-time work rule", value: "Up to 30 hours per week during term for permit holders", year: "2026", source: "National Directorate-General for Aliens Policing", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Budapest" },
    { label: "Population", value: "About 9.5 million", year: "2026", source: "Hungarian Central Statistical Office", verified: false },
    { label: "Currency", value: "Hungarian Forint (HUF)" },
    { label: "Official language", value: "Hungarian" },
    { label: "Time difference with Bangladesh", value: "Budapest is 5 hours behind Dhaka, 4 in summer time" }
  ],
  weather: [
    { label: "Climate", value: "Continental. Cold winters, hot dry summers." },
    { label: "Winter (Dec\u2013Feb)", value: "\u22122\xB0C to 5\xB0C", year: "2026", source: "Hungarian Meteorological Service", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "18\xB0C to 30\xB0C", year: "2026", source: "Hungarian Meteorological Service", verified: false },
    { label: "What to pack", value: "A winter coat, and light clothing for a genuinely hot summer." }
  ],
  popularSubjects: ["Medicine and Dentistry", "Pharmacy", "Computer Science", "Business and Economics", "Civil Engineering", "Agricultural Science", "International Relations"],
  universities: [
    { name: "E\xF6tv\xF6s Lor\xE1nd University (ELTE)", city: "Budapest", ranking: "Top 650 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Szeged", city: "Szeged", ranking: "Medicine and science strengths", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Semmelweis University", city: "Budapest", ranking: "Medical university with long-running English programs" },
    { name: "Budapest University of Technology and Economics", city: "Budapest", ranking: "Engineering and IT" },
    { name: "University of Debrecen", city: "Debrecen", ranking: "Large international intake across medicine and engineering" }
  ],
  costs: [
    { level: "Bachelor's degree", tuition: "EUR 3,000 \u2013 6,500 per year" },
    { level: "Master's degree", tuition: "EUR 4,000 \u2013 8,000 per year" },
    { level: "Medicine (English program)", tuition: "EUR 14,000 \u2013 19,000 per year" }
  ],
  livingCost: { label: "Living cost", value: "EUR 500 \u2013 750 per month in Budapest, less in Debrecen and Szeged", year: "2026", source: "Study in Hungary estimates", verified: false },
  currency: { code: "HUF", name: "Hungarian Forint" },
  visaName: "Residence permit for study purposes",
  visaSteps: [
    { title: "1. Apply to the university or for Stipendium Hungaricum", body: "The scholarship route runs through Tempus Public Foundation with a January deadline. Self-funded applications go directly to the university." },
    { title: "2. Accept the offer and pay the deposit", body: "Self-funded students pay a first instalment before the acceptance letter is issued." },
    { title: "3. Prepare documents and insurance", body: "Health insurance valid in Hungary and proof of accommodation are both required." },
    { title: "4. Apply at the embassy handling Bangladesh", body: "Submit the residence permit application with originals and biometrics." },
    { title: "5. Collect the permit after arrival", body: "Register your address and collect the residence card in Hungary." }
  ],
  visaDocuments: ["Valid passport", "Letter of acceptance or scholarship award letter", "Proof of tuition payment or scholarship", "Bank statement covering living costs", "Health insurance valid in Hungary", "Accommodation confirmation", "Academic transcripts and certificates, legalised", "IELTS or accepted English test result"],
  proofOfFunds: { label: "Proof of funds", value: "Sufficient funds for living costs for the period of study, at the rate set by the immigration authority", year: "2026", source: "National Directorate-General for Aliens Policing", verified: false },
  processingTime: { label: "Processing time", value: "Typically 4 to 8 weeks", year: "2026", source: "Hungarian embassy handling Bangladesh", verified: false },
  intakes: [
    { name: "Autumn", months: "September", applyBy: "Apply by May\u2013June; Stipendium Hungaricum closes in January", note: "The main intake." },
    { name: "Spring", months: "February", applyBy: "Apply by November", note: "Limited program choice." }
  ],
  englishRequirement: "IELTS 5.5 to 6.5 depending on the program. Medical programs also require an entrance examination in biology and chemistry.",
  scholarships: [
    { name: "Stipendium Hungaricum", who: "Bangladeshi applicants at bachelor's, master's and PhD level", body: "Full tuition, a monthly stipend, accommodation contribution and medical insurance. The application window usually closes in mid-January." },
    { name: "University partial scholarships", who: "Self-funded applicants with good grades", body: "Tuition reductions offered directly by universities, typically 10 to 30 percent." }
  ],
  jobSectors: ["Automotive manufacturing", "Information technology and shared services", "Pharmaceuticals", "Healthcare", "Tourism", "Logistics"],
  partTimeWork: { label: "Part-time work", value: "Up to 30 hours per week during term for residence permit holders", year: "2026", source: "National Directorate-General for Aliens Policing", verified: false },
  postStudyWork: { label: "Post-study work", value: "Residence permit for job seeking of up to 9 months after graduation", year: "2026", source: "National Directorate-General for Aliens Policing", verified: false },
  cities: [
    { name: "Budapest", body: "The capital, with most universities, most jobs and the most international community." },
    { name: "Debrecen", body: "A university city with large medical and engineering intakes and much lower rent." },
    { name: "Szeged", body: "A southern student city known for medicine and science." },
    { name: "P\xE9cs", body: "Small and historic, with an established medical school teaching in English." }
  ],
  studentLife: "University dormitories are inexpensive and most scholarship students use them. Budapest has a visible international student community and halal food is available. Hungarian is difficult, but daily life in student areas runs in English.",
  faqs: [
    { q: "What is Stipendium Hungaricum and can Bangladeshi students apply?", a: "It is a Hungarian government scholarship covering tuition, a monthly stipend, accommodation contribution and insurance. Bangladesh is a partner country, and applications usually close in mid-January." },
    { q: "Is a Hungarian medical degree recognised?", a: "Hungarian medical degrees are recognised across the EU and widely elsewhere. If you intend to practise in a specific country, check that country's licensing requirement before you enrol." },
    { q: "Is there an entrance exam for medicine?", a: "Yes, usually a written or online test in biology and chemistry, sometimes with an interview. Prepare for it several months ahead." },
    { q: "How much does a year cost if I am self-funded?", a: "For most non-medical programs, tuition of EUR 3,000 to 6,500 plus roughly EUR 6,000 to 9,000 of living costs." },
    { q: "Can I work while studying?", a: "Yes, up to 30 hours a week during term once you hold your residence permit." }
  ],
  hubFacts: ["Stipendium Hungaricum covers tuition plus stipend", "Tuition EUR 3,000\u20138,000/year", "Medicine in English", "Living cost EUR 500\u2013750/month", "9-month job search permit"]
};

// lib/data/countries/romania.ts
var romania = {
  slug: "study-in-romania",
  name: "Romania",
  flag: "\u{1F1F7}\u{1F1F4}",
  region: "europe",
  inHeader: false,
  blurb: "The lowest tuition in the EU, English-taught medicine and engineering, and Schengen access.",
  intro: "Romania has the lowest combined tuition and living costs of any EU destination on this site. Medicine, dentistry and engineering are taught in English at long-established universities. Processing is straightforward, and the letter of acceptance from the ministry is the step that takes the longest.",
  whyCards: [
    { title: "The cheapest route into the EU", body: "Tuition from around EUR 2,000 a year for most programs, with living costs to match." },
    { title: "Medicine and dentistry in English", body: "Romanian medical universities have taught in English for decades and their degrees are recognised across the EU." },
    { title: "Schengen access", body: "Romania joined the Schengen area, so your residence permit lets you travel within the zone." }
  ],
  education: [
    { label: "Universities", value: "Around 90 accredited higher education institutions", year: "2026", source: "Romanian Ministry of Education", verified: false },
    { label: "Degree types", value: "Bachelor (3\u20134 years), Master's (2 years), one-tier Medicine (6 years), PhD" },
    { label: "Teaching language", value: "Romanian, with English and French programs at many universities" },
    { label: "Intakes", value: "October (main) and February (limited)" },
    { label: "Part-time work rule", value: "Up to 4 hours per day for student permit holders", year: "2026", source: "Romanian General Inspectorate for Immigration", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Bucharest" },
    { label: "Population", value: "About 19 million", year: "2026", source: "Romanian National Institute of Statistics", verified: false },
    { label: "Currency", value: "Romanian Leu (RON)" },
    { label: "Official language", value: "Romanian" },
    { label: "Time difference with Bangladesh", value: "Bucharest is 4 hours behind Dhaka, 3 in summer time" }
  ],
  weather: [
    { label: "Climate", value: "Continental. Cold snowy winters and hot summers." },
    { label: "Winter (Dec\u2013Feb)", value: "\u22124\xB0C to 4\xB0C", year: "2026", source: "Romanian National Meteorological Administration", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "18\xB0C to 31\xB0C", year: "2026", source: "Romanian National Meteorological Administration", verified: false },
    { label: "What to pack", value: "Winter boots and a heavy coat. Bucharest summers are hot." }
  ],
  popularSubjects: ["Medicine and Dentistry", "Pharmacy", "Computer Science and IT", "Civil Engineering", "Business Administration", "Veterinary Medicine", "Automotive Engineering"],
  universities: [
    { name: "University of Bucharest", city: "Bucharest", ranking: "Leading comprehensive university", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Babe\u0219-Bolyai University", city: "Cluj-Napoca", ranking: "Largest university in Romania", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Carol Davila University of Medicine and Pharmacy", city: "Bucharest", ranking: "Medicine and pharmacy in English" },
    { name: "Politehnica University of Bucharest", city: "Bucharest", ranking: "Engineering and IT" },
    { name: "Iuliu Ha\u021Bieganu University of Medicine and Pharmacy", city: "Cluj-Napoca", ranking: "Long-running English medical program" }
  ],
  costs: [
    { level: "Bachelor's degree", tuition: "EUR 2,000 \u2013 4,000 per year" },
    { level: "Master's degree", tuition: "EUR 2,500 \u2013 5,000 per year" },
    { level: "Medicine and Dentistry (English)", tuition: "EUR 5,000 \u2013 9,000 per year" }
  ],
  livingCost: { label: "Living cost", value: "EUR 400 \u2013 650 per month", year: "2026", source: "Study in Romania estimates", verified: false },
  currency: { code: "RON", name: "Romanian Leu" },
  visaName: "Long-stay student visa (D/SD)",
  visaSteps: [
    { title: "1. Apply to the university", body: "Submit documents for the ministry Letter of Acceptance. This is the longest step and can take two to three months." },
    { title: "2. Receive the Letter of Acceptance", body: "Issued by the Ministry of Education, not the university alone. You cannot apply for the visa without it." },
    { title: "3. Pay the first year or first instalment", body: "Payment receipts are part of the visa file." },
    { title: "4. Apply at the Romanian embassy handling Bangladesh", body: "Submit the long-stay visa application with legalised documents." },
    { title: "5. Apply for the residence permit after arrival", body: "Register with the immigration office within the required period." }
  ],
  visaDocuments: ["Valid passport", "Letter of Acceptance from the Ministry of Education", "Proof of tuition payment", "Bank statement covering living costs", "Medical insurance valid in Romania", "Academic transcripts and certificates, apostilled or legalised", "Police clearance certificate", "Accommodation confirmation", "Passport photographs"],
  proofOfFunds: { label: "Proof of funds", value: "Living costs for the stay at the minimum monthly level set by the immigration authority", year: "2026", source: "Romanian General Inspectorate for Immigration", verified: false },
  processingTime: { label: "Processing time", value: "Letter of Acceptance 6 to 12 weeks, then visa typically 2 to 4 weeks", year: "2026", source: "Romanian Ministry of Education and embassy handling Bangladesh", verified: false },
  intakes: [
    { name: "Autumn", months: "October", applyBy: "Apply by April\u2013June", note: "Start early; the Letter of Acceptance takes months." },
    { name: "Spring", months: "February", applyBy: "Apply by October", note: "Limited program choice." }
  ],
  englishRequirement: "IELTS 5.5 to 6.0 for most programs, or an English language certificate accepted by the university. Medical programs usually add an interview or entrance test.",
  noIeltsOption: "Several universities accept a Medium of Instruction certificate or run their own language assessment.",
  scholarships: [
    { name: "Romanian Government Scholarships", who: "Non-EU applicants through the Ministry of Foreign Affairs", body: "Covers tuition, accommodation and a monthly allowance. Applications run through a fixed annual cycle, usually closing in March." },
    { name: "University tuition reductions", who: "Students with strong academic records", body: "Partial reductions offered directly by universities." }
  ],
  jobSectors: ["Information technology and outsourcing", "Automotive manufacturing", "Healthcare", "Construction", "Agriculture", "Logistics"],
  partTimeWork: { label: "Part-time work", value: "Up to 4 hours per day for student residence permit holders", year: "2026", source: "Romanian General Inspectorate for Immigration", verified: false },
  postStudyWork: { label: "Post-study work", value: "Graduates may extend their stay to seek work; terms are set by the immigration authority", year: "2026", source: "Romanian General Inspectorate for Immigration", verified: false },
  cities: [
    { name: "Bucharest", body: "The capital and the largest job market, with the widest program choice." },
    { name: "Cluj-Napoca", body: "The student city of Romania, with a strong IT sector and a lively international community." },
    { name: "Timi\u0219oara", body: "Western Romania, close to Hungary and Serbia, with engineering and IT employers." },
    { name: "Ia\u0219i", body: "A historic university city in the east, with low living costs and medical programs." }
  ],
  studentLife: "Dormitories are cheap and most international students start there. Cluj and Bucharest have the largest international communities. Romanian is not required for English-taught programs but helps in daily life and part-time work.",
  faqs: [
    { q: "Why does the Romanian process take so long?", a: "The Letter of Acceptance is issued by the Ministry of Education, not the university alone, and that step commonly takes six to twelve weeks. Start your application in the first half of the year for an October start." },
    { q: "Is a Romanian medical degree recognised?", a: "Romanian medical degrees are recognised across the EU. If you plan to practise in a particular country, confirm that country's licensing route before enrolling." },
    { q: "How cheap is it really?", a: "For most non-medical programs, tuition of EUR 2,000 to 4,000 plus living costs of around EUR 5,000 to 7,000 a year. It is the lowest total of any EU destination we work with." },
    { q: "Can I travel in Europe on my permit?", a: "Yes. Romania is part of the Schengen area, so your residence permit allows short stays elsewhere in the zone." },
    { q: "Do I need IELTS?", a: "Usually 5.5 to 6.0, though several universities accept a Medium of Instruction letter or their own assessment." }
  ],
  hubFacts: ["Tuition from EUR 2,000/year", "Living cost EUR 400\u2013650/month", "Medicine and dentistry in English", "October intake, apply by April\u2013June", "Schengen access"]
};

// lib/data/countries/netherlands.ts
var netherlands = {
  slug: "study-in-netherlands",
  name: "Netherlands",
  theName: "the Netherlands",
  flag: "\u{1F1F3}\u{1F1F1}",
  region: "europe",
  inHeader: false,
  blurb: "More English-taught degrees than anywhere else in Europe, and a one-year orientation visa.",
  intro: "The Netherlands teaches more degrees in English than any other non-English-speaking country. Research universities and universities of applied sciences both take Bangladeshi students. After graduating you get a one-year orientation permit, the zoekjaar, to find work with no employer sponsor needed.",
  whyCards: [
    { title: "English everywhere", body: "Hundreds of bachelor's and master's programs are taught fully in English, and daily life runs in English in the big cities." },
    { title: "The orientation year", body: "A one-year residence permit after graduation that lets you work any job while you look for a career role." },
    { title: "Two routes, one country", body: "Research universities for academic study, universities of applied sciences for practical programs with built-in placements." }
  ],
  education: [
    { label: "Universities", value: "13 research universities and around 36 universities of applied sciences", year: "2026", source: "Nuffic", verified: false },
    { label: "Degree types", value: "Bachelor (3\u20134 years), Master's (1\u20132 years), PhD" },
    { label: "Teaching language", value: "Dutch and English; most international programs are in English" },
    { label: "Intakes", value: "September (main) and February (limited)" },
    { label: "Part-time work rule", value: "16 hours per week during term, or full time in June, July and August, with a work permit held by the employer", year: "2026", source: "IND (Immigration and Naturalisation Service)", verified: false }
  ],
  countryStats: [
    { label: "Capital", value: "Amsterdam" },
    { label: "Population", value: "About 18 million", year: "2026", source: "CBS Statistics Netherlands", verified: false },
    { label: "Currency", value: "Euro (EUR)" },
    { label: "Official language", value: "Dutch, with very widespread English" },
    { label: "Time difference with Bangladesh", value: "Amsterdam is 5 hours behind Dhaka, 4 in summer time" }
  ],
  weather: [
    { label: "Climate", value: "Mild, wet and windy. Rarely very cold or very hot." },
    { label: "Winter (Dec\u2013Feb)", value: "1\xB0C to 7\xB0C", year: "2026", source: "KNMI", verified: false },
    { label: "Summer (Jun\u2013Aug)", value: "14\xB0C to 23\xB0C", year: "2026", source: "KNMI", verified: false },
    { label: "What to pack", value: "A waterproof jacket and a bicycle lock. You will cycle." }
  ],
  popularSubjects: ["Business and International Management", "Computer Science and AI", "Logistics and Supply Chain", "Water and Environmental Engineering", "Agriculture and Food Technology", "Psychology", "Data Science"],
  universities: [
    { name: "Delft University of Technology", city: "Delft", ranking: "Top 50 worldwide, engineering", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "University of Amsterdam", city: "Amsterdam", ranking: "Top 60 worldwide", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Wageningen University", city: "Wageningen", ranking: "World leader in agriculture and food science", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Eindhoven University of Technology", city: "Eindhoven", ranking: "Top 130 worldwide, strong industry links", rankingYear: "2026", rankingSource: "QS World University Rankings" },
    { name: "Hanze University of Applied Sciences", city: "Groningen", ranking: "Applied programs with placements" }
  ],
  costs: [
    { level: "Bachelor's degree (non-EU)", tuition: "EUR 8,000 \u2013 15,000 per year" },
    { level: "Master's degree (non-EU)", tuition: "EUR 12,000 \u2013 22,000 per year" },
    { level: "University of applied sciences", tuition: "EUR 7,500 \u2013 12,000 per year", note: "Usually cheaper than research universities" }
  ],
  livingCost: { label: "Living cost", value: "EUR 900 \u2013 1,300 per month; Amsterdam is the most expensive", year: "2026", source: "Nuffic and IND requirement", verified: false },
  currency: { code: "EUR", name: "Euro" },
  visaName: "MVV entry visa and residence permit for study",
  visaSteps: [
    { title: "1. Apply to the institution", body: "Apply through Studielink or directly. Non-EU deadlines are often 1 April or 1 May for September." },
    { title: "2. Institution applies for your permit", body: "Dutch institutions act as your sponsor and apply to the IND for both the MVV and the residence permit." },
    { title: "3. Show the required funds", body: "Transfer living costs for the year to the institution or show them in your own account." },
    { title: "4. Collect the MVV in Dhaka", body: "Once approved, collect the entry visa sticker from the embassy handling Bangladesh." },
    { title: "5. Collect your residence card after arrival", body: "Pick up the card from the IND desk and register with the municipality." }
  ],
  visaDocuments: ["Valid passport", "Admission letter from a recognised sponsor institution", "Evidence of funds for one year of living costs", "Proof of tuition payment", "Academic transcripts and certificates", "IELTS or accepted English test result", "Birth certificate, legalised where required", "Tuberculosis test undertaking"],
  proofOfFunds: { label: "Proof of funds", value: "Living costs for twelve months at the rate set annually by the IND, plus tuition", year: "2026", source: "IND", verified: false },
  processingTime: { label: "Processing time", value: "Typically 2 to 8 weeks once the institution submits, as they apply on your behalf", year: "2026", source: "IND", verified: false },
  intakes: [
    { name: "September", months: "September", applyBy: "Apply by 1 April or 1 May", note: "The main intake with full program choice." },
    { name: "February", months: "February", applyBy: "Apply by October", note: "A limited set of programs." }
  ],
  englishRequirement: "IELTS 6.0 to 6.5 for bachelor's and 6.5 to 7.0 for master's, depending on the program.",
  scholarships: [
    { name: "Orange Knowledge and NL Scholarship", who: "Non-EU applicants, including Bangladeshi students", body: "Government-backed awards of around EUR 5,000 for a first year of study at participating institutions." },
    { name: "Holland Scholarship", who: "First-year bachelor's and master's students", body: "A one-off award of roughly EUR 5,000 towards the first year. Applications close early, often in February." },
    { name: "University excellence scholarships", who: "Outstanding applicants", body: "Partial to full tuition awards from individual universities, each with its own deadline." }
  ],
  jobSectors: ["Logistics and port operations", "Information technology", "Agri-food technology", "Water management", "Finance and consulting", "Semiconductors"],
  partTimeWork: { label: "Part-time work", value: "16 hours per week during term or full time over the summer, with an employer-held work permit", year: "2026", source: "IND", verified: false },
  postStudyWork: { label: "Post-study work", value: "Orientation year (zoekjaar) residence permit for 12 months, with no employer sponsorship needed", year: "2026", source: "IND", verified: false },
  cities: [
    { name: "Amsterdam", body: "The biggest job market and the hardest place to find a room. Start your housing search months ahead." },
    { name: "Rotterdam", body: "Europe's largest port, with logistics, trade and architecture work. Rent is lower than Amsterdam." },
    { name: "Eindhoven", body: "The technology region, home to semiconductor and electronics employers." },
    { name: "Groningen", body: "A northern student city, cheaper and lively, with a big international intake." }
  ],
  studentLife: "Housing is the single biggest challenge, so apply for student accommodation the day you accept your offer. Everyone cycles. Student associations run introduction weeks that are worth attending. Halal food is widely available in Amsterdam, Rotterdam and The Hague.",
  faqs: [
    { q: "Do I need to speak Dutch?", a: "Not for study, and not for most daily life in the big cities. For long-term work outside international companies, Dutch helps a great deal." },
    { q: "What is the orientation year?", a: "A one-year residence permit after graduation that lets you take any job while you search for a career role, without an employer sponsoring you." },
    { q: "How hard is student housing?", a: "Hard, especially in Amsterdam and Utrecht. Apply through the university housing service as soon as you are admitted, and never pay a deposit to an unverified landlord." },
    { q: "What is the difference between a research university and a university of applied sciences?", a: "Research universities are academic and lead to master's and PhD study. Universities of applied sciences are practical, include work placements, and cost less." },
    { q: "When is the application deadline?", a: "For September entry, most non-EU deadlines fall on 1 April or 1 May, and some competitive programs close in January." }
  ],
  hubFacts: ["Most English-taught degrees in Europe", "Tuition EUR 8,000\u201322,000/year", "September intake, 1 April\u20131 May deadline", "16 hours of work a week in term", "1-year orientation permit"]
};

// lib/data/countries/index.ts
var countries = [
  canada,
  southKorea,
  australia,
  malaysia,
  newZealand,
  uk,
  germany,
  netherlands,
  finland,
  norway,
  lithuania,
  hungary,
  romania
];
var europeOrder = [
  "study-in-norway",
  "study-in-finland",
  "study-in-germany",
  "study-in-lithuania",
  "study-in-hungary",
  "study-in-romania",
  "study-in-netherlands"
];
var europeanCountries = europeOrder.map((slug) => countries.find((c) => c.slug === slug)).filter((c) => Boolean(c));
var coreCountries = countries.filter((c) => c.region === "core");
var countrySlugs = countries.map((c) => c.slug);

// lib/data/destinations.ts
var destinationCards = [
  ...coreCountries.map((c) => ({
    href: `/${c.slug}`,
    name: c.name,
    flag: c.flag,
    blurb: c.blurb,
    seed: c.slug,
    photo: countryPhoto(c.slug)
  })),
  {
    href: "/study-in-europe",
    name: "Study in Europe",
    flag: "\u{1F1EA}\u{1F1FA}",
    blurb: "Seven countries, low or no tuition, Schengen travel and English-taught degrees.",
    seed: "study-in-europe",
    photo: img.people[2]
  }
];
export {
  authors,
  destinationCards,
  events,
  flagshipScholarships,
  mediaItems,
  offices,
  pastEvents,
  posts,
  postsByDate,
  pressReleases,
  services,
  siteFaqs,
  successStories,
  upcomingEvents
};
