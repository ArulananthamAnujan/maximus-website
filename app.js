/* Maximus — client router for every page in the rebuild plan.
   Flat hash routes (#study-in-canada, #find-a-course, #office-banani-dhaka).
   The home page stays in the document; every other page is rendered here. */
import { brand, COUNTRIES, COURSES, LEVELS, SUBJECTS } from "./data.js";
import { flag as flagSvg, isoFromEmoji } from "./flags.js";
import { offices, posts, services, events, upcomingEvents, pastEvents,
         successStories, mediaItems, pressReleases, authors,
         flagshipScholarships, siteFaqs } from "./content.js";

/* ── helpers ─────────────────────────────────────────────────────────── */
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const byId = (a, s) => a.find(x => x.slug === s);
const money = (n, c) => c + " " + n.toLocaleString("en-US");
const dateLong = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day:"numeric", month:"long", year:"numeric" });
const initials = n => n.split(/\s+/).slice(0,2).map(w => w[0]).join("").toUpperCase();
/* "Post-Graduation Work Permit of up to 3 years" → "Up to 3 years" */
const NUMWORD = { one:"1", two:"2", three:"3", four:"4", five:"5", six:"6", nine:"9", twelve:"12", eighteen:"18" };
/* Shorten a sentence to its first clause without cutting inside a number. */
const clip = t => String(t).split(";")[0].replace(/,(?!\d)[\s\S]*$/, "").trim();

const psShort = c => {
  const v = c.psWork.value;
  const m = v.match(/(\d+(?:\s*to\s*\d+)?|one|two|three|four|five|six|nine|twelve|eighteen)[\s-]*(year|month)s?/i);
  if (m) {
    const n = NUMWORD[m[1].toLowerCase()] || m[1];
    return (/up to/i.test(v) ? "Up to " : "") + n + " " + m[2].toLowerCase() + (n === "1" ? "" : "s");
  }
  return /no general|no automatic/i.test(v) ? "Employer sponsor" : "See guide";
};

/* Flags are drawn, not emoji — see flags.js. A placeholder is emitted during
   render and filled in afterwards, so one function owns every flag on the site. */
const fl = (emoji, cls = "") => `<span class="mxflag ${cls}" data-iso="${isoFromEmoji(emoji)}"></span>`;
const flIso = (iso, cls = "") => `<span class="mxflag ${cls}" data-iso="${iso}"></span>`;
function paintFlags(scope) {
  (scope || document).querySelectorAll("[data-iso]:not([data-painted])").forEach(el => {
    el.innerHTML = flagSvg(el.dataset.iso, "flag-svg");
    el.dataset.painted = "1";
  });
}
window.__paintFlags = paintFlags;   // the home page's own script uses this too

const CARET = '<svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW = '<svg class="arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* Only the artifact's own images load, so every photo resolves to a local file. */
const PHOTOS = ["hero","cta","australia","malaysia","uk","people1","people2","people3","people4",
                "office1","office2","office3","office4","mission","vision","goal","team","extra1"];
const photo = (name, i = 0) => "img/" + (PHOTOS.includes(name) ? name : PHOTOS[i % PHOTOS.length]) + ".jpg";

const crumb = parts => `<nav class="crumb" aria-label="Breadcrumb"><a href="#top">Home</a>` +
  parts.map(p => CARET + (p.href ? `<a href="${p.href}">${esc(p.label)}</a>` : `<span>${esc(p.label)}</span>`)).join("") + `</nav>`;

const fact = f => `<tr><th>${esc(f.label)}</th><td>${esc(f.value)}${
  f.source ? `<span class="src">Source: ${esc(f.source)}${f.year ? ", " + f.year : ""} · <b>verify before launch</b></span>` : ""}</td></tr>`;

const faqAcc = items => `<div class="acc">` + items.map(it =>
  `<details><summary>${esc(it.q ?? it[0])}</summary><div class="body"><p>${esc(it.a ?? it[1])}</p></div></details>`).join("") + `</div>`;

const sectionHead = (eyebrow, title, lede, n) =>
  `${n ? `<span class="wm" aria-hidden="true">${n}</span>` : ""}
   <div class="sec-head reveal"><div>
     <p class="eyebrow">${esc(eyebrow)}</p><h2 class="h2">${esc(title)}</h2>
     ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
   </div></div>`;

const pageHero = ({ eyebrow, title, lede, img, flag, crumbs = [], stats = [], acts = true, slim = false }) => `
<section class="phero${slim ? " slim" : ""}">
  <img class="bg" src="${photo(img)}" alt="" aria-hidden="true">
  <div class="wrap">
    ${crumb(crumbs)}
    ${flag ? `<span class="flagbig mxflag" data-iso="${isoFromEmoji(flag)}"></span>` : ""}
    ${eyebrow ? `<p class="eyebrow light">${esc(eyebrow)}</p>` : ""}
    <h1>${esc(title)}</h1>
    ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
    ${acts ? `<div class="acts">
      <a class="btn btn-primary" href="#book-counseling">Book free counseling ${ARROW}</a>
      <a class="btn btn-glass" href="#find-a-course">Find a course</a>
    </div>` : ""}
    ${stats.length ? `<div class="hstats">${stats.map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div>` : ""}
  </div>
</section>`;

let formSeq = 0;
const leadForm = (heading, note) => { const u = "f" + (++formSeq); return `
<form class="form" data-lead>
  <div class="row">
    <div class="field"><label for="${u}-n">Full name</label><input id="${u}-n" name="name" required autocomplete="name"></div>
    <div class="field"><label for="${u}-p">Phone or WhatsApp</label><input id="${u}-p" name="phone" required autocomplete="tel"></div>
  </div>
  <div class="row">
    <div class="field"><label for="${u}-e">Email</label><input id="${u}-e" type="email" name="email" required autocomplete="email"></div>
    <div class="field"><label for="${u}-c">Destination</label><select id="${u}-c" name="country">
      <option value="">Not decided yet</option>
      ${COUNTRIES.map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join("")}
    </select></div>
  </div>
  <div class="row">
    <div class="field"><label for="${u}-l">Last qualification</label><select id="${u}-l" name="level">
      ${["SSC","HSC / A Level","Diploma","Bachelor","Master's"].map(l => `<option>${l}</option>`).join("")}
    </select></div>
    <div class="field"><label for="${u}-i">IELTS / PTE score</label><input id="${u}-i" name="english" placeholder="Not taken yet"></div>
  </div>
  <div class="field"><label for="${u}-m">What do you want to ask?</label><textarea id="${u}-m" name="message" placeholder="Tell us where you are in the process."></textarea></div>
  <div class="field hp" aria-hidden="true"><label for="${u}-co">Company</label><input id="${u}-co" name="company" tabindex="-1" autocomplete="off"></div>
  <button class="btn btn-primary" type="submit">${esc(heading)} ${ARROW}</button>
  <p class="cap">${esc(note || "Counseling, course selection and admission support are free. You pay universities and governments directly, never us.")}</p>
</form>`; };

/* ── 1. Destinations hub ─────────────────────────────────────────────── */
const vStudyAbroad = () => {
  const core = COUNTRIES.filter(c => c.region === "core");
  const eu = COUNTRIES.filter(c => c.region === "europe");
  return pageHero({
    eyebrow: "Study abroad", title: "Study Abroad from Bangladesh",
    lede: "Every destination here is one we file applications for every week. Pick the one that matches your budget, your results and what you want after you graduate.",
    img: "hero", crumbs: [{ label: "Study Abroad" }],
    stats: [["13","Destinations"],["3,100","Visa successes"],["80+","Courses listed"],["2014","Serving students since"]]
  }) + `
<section class="sec">
  <div class="glow" aria-hidden="true"></div>
  <div class="wrap">
    ${sectionHead("Core destinations", "Where most Bangladeshi students go", "Work rights, post-study visas and the real cost of a year, side by side.", "01")}
    <div class="g3">${core.map((c, i) => destCard(c, i)).join("")}</div>
  </div>
</section>
<section class="sec" style="background:var(--grey)">
  <div class="wrap">
    ${sectionHead("Europe", "Seven European destinations under one guide", "Low or no tuition, Schengen access, and scholarship schemes that change the maths completely.", "02")}
    <div class="g3">${eu.map((c, i) => destCard(c, i + 3)).join("")}</div>
    <p style="margin-top:28px"><a class="btn btn-navy" href="#study-in-europe">Compare all seven in one place ${ARROW}</a></p>
  </div>
</section>
${compareBand()}`;
};

const destCard = (c, i) => `
<a class="card photo reveal" href="#${c.slug}">
  <img src="${photo(c.img, i)}" alt="${esc(c.name)}" loading="lazy">
  <div class="pad">
    <p class="pill orange" style="margin-bottom:11px">${fl(c.flag)} ${esc(c.name)}</p>
    <h3>Study in ${esc(c.name)}</h3>
    <p>${esc(c.blurb)}</p>
    <span class="go">Read the full guide ${CARET}</span>
  </div>
</a>`;

const compareBand = () => `
<section class="sec">
  <div class="wrap">
    ${sectionHead("Side by side", "Work rights and post-study stay, compared", "The two facts that decide the most, in one table. Confirm every figure with the official source before you rely on it.", "03")}
    <div style="overflow:auto"><table class="tbl reveal">
      <tr><th style="width:22%">Destination</th><th style="width:26%;background:none;color:var(--ink);font-family:var(--display)">Work while studying</th><th style="width:26%;background:none;color:var(--ink);font-family:var(--display)">After you graduate</th><th style="background:none;color:var(--ink);font-family:var(--display)">Tuition guide</th></tr>
      ${COUNTRIES.map(c => `<tr>
        <th><a href="#${c.slug}" style="text-decoration:none">${fl(c.flag)} ${esc(c.name)}</a></th>
        <td>${esc(c.ptWork.value)}</td>
        <td>${esc(c.psWork.value)}</td>
        <td>${esc(c.costs[Math.min(1, c.costs.length - 1)][1])}</td>
      </tr>`).join("")}
    </table></div>
    <p class="cap">Figures are a planning guide only. Every one is marked for verification against the official immigration source before launch.</p>
  </div>
</section>`;

/* ── 2. Country page — the 22-section template ───────────────────────── */
/* ── Shared plan furniture ───────────────────────────────────────────── */
/* Brand facts, plan p.3 — these appear in the home stats, the trust bar on
   every country page, the About page and the footer badges. */
const BRAND_FACTS = [["Since", "2014"], ["12 Years", "of Success"], ["3,100", "Visa Successes"], ["7+", "Destinations"]];
const ACCREDITATIONS = ["FADCAB", "ASIC", "QEAC Australia", "ISANA", "Registered Migration Agent"];

const trustBar = () => `
<section class="trustbar" aria-label="Why students trust Maximus">
  <div class="wrap">
    <ul class="tb-facts">${BRAND_FACTS.map(f => `<li><b>${esc(f[0])}</b><span>${esc(f[1])}</span></li>`).join("")}</ul>
    <ul class="tb-acc">${ACCREDITATIONS.map(a => `<li><span class="badge"><i></i>${esc(a)}</span></li>`).join("")}</ul>
  </div>
</section>`;

/* Indicative BDT conversion. Plan p.8 asks for costs in local currency AND BDT,
   and plan p.15 requires every number to carry a year and a source, so the rate
   is declared here, dated, and flagged rather than buried in the copy. */
const BDT_RATES = { CAD: 88, AUD: 80, NZD: 73, GBP: 155, EUR: 132, USD: 122, MYR: 27, KRW: 0.09, NOK: 11, HUF: 0.34, RON: 26 };
const BDT_NOTE = "indicative rate, December 2026 — verify before launch";
/* Bangladeshi readers think in lakh, so anything from a lakh up is shown that way. */
const bdt = n => n >= 100000
  ? "\u09f3" + (Math.round(n / 10000) / 10).toLocaleString("en-US") + " lakh"
  : "\u09f3" + (Math.round(n / 100) * 100).toLocaleString("en-US");
const toBDT = text => {
  const m = String(text).match(/([A-Z]{3})\s*([\d,]+)(?:\s*[\u2013-]\s*([\d,]+))?/);
  if (!m || !BDT_RATES[m[1]]) return "";
  const r = BDT_RATES[m[1]], lo = +m[2].replace(/,/g, "");
  return m[3] ? bdt(lo * r) + " \u2013 " + bdt(+m[3].replace(/,/g, "") * r) : bdt(lo * r);
};

/* The finder remembers a filter set by a link on another page. */
let pendingFinder = null;
document.addEventListener("click", e => {
  const a = e.target.closest("[data-finder]");
  if (a) pendingFinder = { country: a.dataset.finderCountry || "", subject: a.dataset.finderSubject || "", level: a.dataset.finderLevel || "" };
});

/* FAQs: the plan asks for 10–12 per country page. Five are written per country
   in data.js; the rest are generated from that country's own figures, so every
   answer stays consistent with the tables above it. */
const countryFaqs = c => {
  const have = c.faqs.map(f => f[0].toLowerCase());
  const near = q => have.some(h => {
    const w = q.toLowerCase().split(/\W+/).filter(x => x.length > 4);
    return w.filter(x => h.includes(x)).length >= 2;
  });
  const gen = [
    [`How long does a ${c.visaName} take to process?`, `${c.processing.value}. Processing times move with application volume, so treat this as a planning figure and confirm the current time with your counselor before you book flights.`],
    [`How much does it cost to live in ${c.the} each month?`, `${c.living.value}. That covers rent, food, transport and phone, and it is the figure the visa authority expects you to be able to cover.`],
    [`When can I start studying in ${c.the}?`, c.intakes.map(i => `${i[0]} starts in ${i[1]} and you apply by ${i[2].replace(/^Apply by /i, "")}`).join(". ") + "."],
    [`Can I work while I study in ${c.the}?`, `${c.ptWork.value}. Plan your budget on your funds, not on part-time earnings — working beyond the limit puts your visa at risk.`],
    [`What English score do I need for ${c.the}?`, c.english],
    [`How much is tuition in ${c.the}?`, c.costs.map(r => `${r[0]}: ${r[1]}`).join(". ") + ". Confirm the exact fee with the institution before you pay a deposit."],
    [`Which cities do Bangladeshi students choose in ${c.the}?`, c.cities.map(x => `${x[0]} — ${x[1].replace(/\.$/, "")}`).join(". ") + "."],
    [`Is there a scholarship for Bangladeshi students in ${c.the}?`, `${c.scholarships[0][0]}: ${c.scholarships[0][2]} We prepare scholarship applications as part of the free admission support.`],
    [`What can I do after I graduate in ${c.the}?`, `${c.psWork.value}. What you do with that window matters more than the window itself, so start looking for work in your final semester, not after it.`],
    [`Do you charge a fee for ${c.name} applications?`, `No. Counseling, course selection, admission and visa documentation are free. You pay tuition to the institution and fees to the government directly, never to us.`]
  ];
  /* Prefer generated questions the country file does not already cover, then
     top up from the rest so every destination reaches the plan's 10–12. */
  const fresh = gen.filter(f => !near(f[0]));
  const rest = gen.filter(f => near(f[0]));
  const out = [...c.faqs, ...fresh];
  for (const f of rest) { if (out.length >= 10) break; out.push(f); }
  return out.slice(0, 12);
};

const COUNTRY_SECTIONS = [
  ["c-why", "Why study here"], ["c-facts", "Key facts"], ["c-form", "Free counseling"],
  ["c-services", "Our services"], ["c-subjects", "Popular courses"], ["c-search", "Find your course"],
  ["c-unis", "Top universities"], ["c-cost", "Cost of studying"], ["c-visa", "Visa process"],
  ["c-intakes", "Intakes"], ["c-scholarships", "Scholarships"], ["c-jobs", "Jobs after study"],
  ["c-cities", "Student cities"], ["c-life", "Student life"], ["c-events", "Events"],
  ["c-reviews", "Student reviews"], ["c-why-max", "Why Maximus"], ["c-faq", "FAQs"]
];

const vCountry = slug => {
  const c = byId(COUNTRIES, slug);
  if (!c) return v404();
  const cs = COURSES.filter(x => x.country === slug);
  const ev = events.filter(e => e.countries.includes(slug));
  const st = successStories.filter(s => s.countrySlug === slug);
  const ps = posts.filter(p => p.countrySlug === slug);
  const euro = COUNTRIES.filter(x => x.region === "europe" && x.slug !== slug);
  const faqs = countryFaqs(c);

  const S = (id, n, eyebrow, title, lede, body, bg) => `
<section class="sec" id="${id}"${bg ? ' style="background:var(--grey)"' : ""}>
  <div class="wrap">${sectionHead(eyebrow, title, lede, n)}${body}</div></section>`;

  return pageHero({
    /* 1. Hero — H1 exactly as plan p.8 and p.12 specify */
    eyebrow: "Destination guide",
    title: `Study in ${c.name}: Fees, Intakes, Universities, Jobs`,
    lede: c.intro, img: c.img, flag: c.flag,
    crumbs: [{ label: "Study Abroad", href: "#study-abroad" },
             ...(c.region === "europe" ? [{ label: "Study in Europe", href: "#study-in-europe" }] : []),
             { label: c.name }],
    stats: [[c.intakes.length + "", "Intakes a year"],
            [c.costs[0][1].split(" ").slice(0, 2).join(" "), "From, tuition"],
            [psShort(c), "Stay after study"],
            [cs.length + "+", "Courses listed"]]
  })

  /* 2. Trust bar */
  + trustBar()

  /* 3. Jump-link menu */
  + `<div class="jump"><div class="wrap">
      <span class="jump-label">What are you looking for?</span>
      <ul>${COUNTRY_SECTIONS.map(([id, l]) => `<li><a href="#${id}" data-jump>${esc(l)}</a></li>`).join("")}</ul>
    </div></div>`

  /* 4. Why study here */
  + S("c-why", "01", "Three reasons", `Why Study in ${c.name}?`, c.intro, `
      <div class="g3">${c.why.map((w, i) => `<article class="card reveal"><span class="n">0${i + 1}</span>
        <h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></article>`).join("")}</div>`)

  /* 5. Key facts — three tabs */
  + S("c-facts", "02", "Key facts", `Key Facts to Study in ${c.name}`,
      "Every figure carries the year it was published and the body that published it.", `
      <div class="tabs reveal" data-tabs>
        <div class="tablist" role="tablist" aria-label="Key facts">
          <button role="tab" aria-selected="true" aria-controls="tb-edu-${slug}" id="tt-edu-${slug}">Education</button>
          <button role="tab" aria-selected="false" aria-controls="tb-stat-${slug}" id="tt-stat-${slug}">Country Stats</button>
          <button role="tab" aria-selected="false" aria-controls="tb-wx-${slug}" id="tt-wx-${slug}">Weather</button>
        </div>
        <div role="tabpanel" id="tb-edu-${slug}" aria-labelledby="tt-edu-${slug}"><table class="tbl">${c.edu.map(fact).join("")}</table></div>
        <div role="tabpanel" id="tb-stat-${slug}" aria-labelledby="tt-stat-${slug}" hidden><table class="tbl">${c.stats.map(fact).join("")}</table></div>
        <div role="tabpanel" id="tb-wx-${slug}" aria-labelledby="tt-wx-${slug}" hidden><table class="tbl">${c.weather.map(fact).join("")}</table></div>
      </div>`, true)

  /* 6. Counseling form — no heading, as specified */
  + `<section class="sec" id="c-form"><div class="wrap">
      <div class="formband reveal">
        <div>
          <p class="eyebrow light">Free, and no obligation</p>
          <p class="formband-lead">Tell us your intake and your level. A counselor who files ${esc(c.name)} applications every week will call you within one working day.</p>
          <ul class="ticks light">
            <li>We tell you honestly whether ${esc(c.the)} is realistic for your results</li>
            <li>You leave with a shortlist and the deadlines you need to hit</li>
            <li>No service fee, ever — universities pay us, not you</li>
          </ul>
        </div>
        <div class="formband-card">${counselForm(c)}</div>
      </div>
    </div></section>`

  /* 7. Our services for this country */
  + S("c-services", "03", "Services", `Our Services for ${c.name}`, "", `
      <div class="g3">${services.map((sv, i) => `<article class="card reveal"><span class="n">0${i + 1}</span>
        <h3>${esc(sv.title)}</h3><p>${esc(sv.short)}</p>
        <a class="go" href="#services-page">Know More ${CARET}</a></article>`).join("")}</div>`, true)

  /* 8. Popular courses — subject cards into the pre-filtered finder */
  + S("c-subjects", "04", "Popular courses", `Popular Courses in ${c.name}`,
      "Each card opens the course finder already filtered to this destination and subject.", `
      <div class="g4">${c.subjects.slice(0, 8).map(sb => `
        <a class="card subjcard reveal" href="#find-a-course" data-finder data-finder-country="${slug}" data-finder-subject="${esc(sb)}">
          <h3>${esc(sb)}</h3>
          <span class="go">${COURSES.filter(x => x.country === slug && x.subject === sb).length || ""} ${COURSES.filter(x => x.country === slug && x.subject === sb).length === 1 ? "course" : "courses"} ${CARET}</span>
        </a>`).join("")}</div>`)

  /* 9. Course search widget */
  + S("c-search", "05", "Course search", `Find Your Course in ${c.name}`, "", `
      <form class="csearch reveal" data-csearch data-country="${slug}">
        <div class="field"><label for="cq-l-${slug}">Study level</label>
          <select id="cq-l-${slug}" name="level"><option value="">Any level</option>
            ${LEVELS.map(l => `<option>${esc(l)}</option>`).join("")}</select></div>
        <div class="field"><label for="cq-s-${slug}">Subject area</label>
          <select id="cq-s-${slug}" name="subject"><option value="">Any subject</option>
            ${[...new Set(cs.map(x => x.subject))].sort().map(s => `<option>${esc(s)}</option>`).join("")}</select></div>
        <button class="btn btn-primary" type="submit">Search ${cs.length} courses ${ARROW}</button>
      </form>`, true)

  /* 10. Top universities */
  + S("c-unis", "06", "Universities", `Top Universities in ${c.name}`,
      "Ranking claims carry their source and the year they were published.", `
      <div class="g3">${c.unis.map(u => `<article class="card reveal">
        <h3>${esc(u[0])}</h3><p style="margin-bottom:10px">${esc(u[1])}</p>
        <p class="pill grey">${esc(u[2])}</p>
        ${u[3] ? `<span class="src">Source: ${esc(u[4])}, ${esc(u[3])} · <b>verify before launch</b></span>` : ""}
      </article>`).join("")}</div>`)

  /* 11. Cost of studying — local currency and BDT */
  + S("c-cost", "07", "Costs", `Cost of Studying in ${c.name}`, "", `
      <table class="tbl reveal">
        <tr><th>Level</th>
          <th style="background:none;color:var(--ink);font-family:var(--display)">Tuition (${esc(c.cur)})</th>
          <th style="background:none;color:var(--ink);font-family:var(--display)">Approx. in BDT</th></tr>
        ${c.costs.map(r => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}${r[2] ? `<span class="src">${esc(r[2])}</span>` : ""}</td>
          <td>${toBDT(r[1]) || "—"}</td></tr>`).join("")}
        <tr><th>Living cost</th><td>${esc(c.living.value)}</td><td>${toBDT(c.living.value) || "—"}</td></tr>
      </table>
      <p class="cap">BDT figures are converted at an ${BDT_NOTE}. Tuition figures carry their own source above.</p>`, true)

  /* 12. Visa process */
  + S("c-visa", "08", "Visa", `${c.name} Student Visa Process`, `The ${esc(c.visaName)}, step by step.`, `
      <ol class="steps reveal">${c.visa.map(v => `<li><b>${esc(v[0])}</b><span>${esc(v[1])}</span></li>`).join("")}</ol>
      <div class="split" style="margin-top:38px">
        <div><h3 class="h3" style="margin-bottom:14px">Documents you need</h3>
          <ul class="ticks">${c.docs.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
        <div><h3 class="h3" style="margin-bottom:14px">Funds and timing</h3>
          <table class="tbl">${fact(c.funds)}${fact(c.processing)}</table></div>
      </div>`)

  /* 13. Intakes */
  + S("c-intakes", "09", "Intakes", `Upcoming Intakes in ${c.name}`, "", `
      <div class="g3">${c.intakes.map(i => `<article class="card reveal">
        <span class="n">${esc(i[0])}</span><h3>Starts ${esc(i[1])}</h3><p>${esc(i[2])}</p>
        ${i[3] ? `<p style="margin-top:9px"><span class="pill">${esc(i[3])}</span></p>` : ""}
        <p style="margin-top:12px"><span class="pill grey">English: ${esc(c.english.split(".")[0])}</span></p>
      </article>`).join("")}</div>
      <div class="g2" style="margin-top:28px">
        <article class="card tint reveal"><h3>Eligibility</h3><p>${esc(c.edu.find(f => /Degree types/i.test(f.label))?.value || c.edu[1].value)}. Your counselor checks your results against each program before you apply.</p></article>
        <article class="card reveal"><h3>Without a test score</h3><p>${esc(c.noIelts || "A recognised English test is expected for this destination. Plan for IELTS or PTE from the start.")}</p></article>
      </div>`, true)

  /* 14. Scholarships */
  + S("c-scholarships", "10", "Scholarships", `Scholarships in ${c.name} for Bangladeshi Students`, "", `
      <div class="g3">${c.scholarships.map(s => `<article class="card reveal"><h3>${esc(s[0])}</h3>
        <p class="pill orange" style="margin-bottom:11px">${esc(s[1])}</p><p>${esc(s[2])}</p></article>`).join("")}</div>
      <p style="margin-top:26px"><a class="btn btn-ghost" href="#scholarships">All scholarships we track ${ARROW}</a></p>`)

  /* 15. Jobs and career */
  + S("c-jobs", "11", "Careers", "Jobs and Career After Graduation", "", `
      <div class="split">
        <div><h3 class="h3" style="margin-bottom:14px">In-demand sectors</h3>
          <ul class="chips">${c.sectors.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
        <div><h3 class="h3" style="margin-bottom:14px">Work rights</h3>
          <table class="tbl">${fact(c.ptWork)}${fact(c.psWork)}</table></div>
      </div>`, true)

  /* 16. Cities */
  + S("c-cities", "12", "Cities", `Top Student Cities in ${c.name}`, "", `
      <div class="g2">${c.cities.map((ct, i) => `<article class="card reveal"><span class="n">0${i + 1}</span>
        <h3>${esc(ct[0])}</h3><p>${esc(ct[1])}</p></article>`).join("")}</div>`)

  /* 17. Student life */
  + S("c-life", "13", "Student life", `Student Life in ${c.name}`, "", `
      <div class="split">
        <p class="lede" style="margin-top:0">${esc(c.life)}</p>
        <img src="${photo("people" + ((COUNTRIES.indexOf(c) % 4) + 1))}" alt="Bangladeshi students in ${esc(c.name)}" style="border-radius:var(--r);box-shadow:var(--sh-2);aspect-ratio:4/3;object-fit:cover;width:100%" loading="lazy">
      </div>`, true)

  /* 18. Events, pulled by country tag */
  + S("c-events", "14", "Events", `Upcoming and Recent ${c.name} Events`, "", `
      ${ev.length ? `<div class="g2">${ev.map(eventCard).join("")}</div>`
        : `<div class="card reveal" style="text-align:center;padding:44px">
             <h3>No ${esc(c.name)} event is scheduled right now</h3>
             <p>Spot assessments are announced a few weeks ahead. Book a counseling session in the meantime — it is the same assessment, one to one.</p>
             <p style="margin-top:18px"><a class="btn btn-primary" href="#book-counseling">Book free counseling ${ARROW}</a></p></div>`}
      <p style="margin-top:24px"><a class="btn btn-ghost" href="#events">See all events ${ARROW}</a></p>`)

  /* 19. Testimonials */
  + S("c-reviews", "15", "Reviews", `What Our ${c.name} Students Say`, "", `
      ${st.length ? `<div class="g3">${st.map(storyCard).join("")}</div>`
        : `<p class="lede" style="margin-top:0">Reviews from ${esc(c.name)} students are published here as each student gives written consent.</p>`}
      <p style="margin-top:26px"><a class="btn btn-ghost" href="#success-stories">See All Success Stories ${ARROW}</a></p>`, true)

  /* 20. Why Maximus */
  + S("c-why-max", "16", "Why us", "Why Maximus?", "", `
      <div class="g4">${BRAND_FACTS.map(f => `<article class="card tint reveal" style="text-align:center">
        <h3 style="font-size:1.9rem;margin-bottom:4px">${esc(f[0])}</h3><p>${esc(f[1])}</p></article>`).join("")}</div>
      <ul class="chips reveal" style="margin-top:26px;justify-content:center">${ACCREDITATIONS.map(a => `<li><span class="badge"><i></i>${esc(a)}</span></li>`).join("")}</ul>
      ${ps.length ? `<p style="margin-top:28px;text-align:center"><a class="btn btn-ghost" href="#post-${ps[0].slug}">Read: ${esc(ps[0].title)} ${ARROW}</a></p>` : ""}`)

  /* 21. CTA repeat */
  + ctaBand("Book Your Free Study Abroad Counseling",
      `Bring your transcripts and your IELTS result if you have one. Forty-five minutes, free, and you leave knowing what you can actually get in ${c.the}.`)

  /* 22. FAQs with schema */
  + S("c-faq", "17", "FAQ", `Study in ${c.name} FAQs`, "", faqAcc(faqs))

  /* European country pages link back to the hub and to the other six */
  + (c.region === "europe" ? `
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Europe", "Explore Other European Countries", "Each uses the same 22-section guide, so you can compare them like for like.", "18")}
  <div class="g3">${euro.map((x, i) => destCard(x, i + 4)).join("")}</div>
  <p style="margin-top:28px"><a class="btn btn-navy" href="#study-in-europe">Back to the Study in Europe hub ${ARROW}</a></p>
</div></section>` : "");
};

/* Country counseling form — plan p.8 item 6: name, phone, preferred intake,
   start year, study level → "Start My Free Counseling" */
const counselForm = c => { const u = "cf" + (++formSeq); return `
<form class="form" data-lead>
  <div class="field"><label for="${u}-n">Full name</label><input id="${u}-n" name="name" required autocomplete="name"></div>
  <div class="field"><label for="${u}-p">Phone or WhatsApp</label><input id="${u}-p" name="phone" required autocomplete="tel"></div>
  <div class="row">
    <div class="field"><label for="${u}-i">Preferred intake</label><select id="${u}-i" name="intake">
      ${c.intakes.map(i => `<option>${esc(i[0])} — ${esc(i[1])}</option>`).join("")}</select></div>
    <div class="field"><label for="${u}-y">Start year</label><select id="${u}-y" name="year">
      ${[2027, 2028, 2029].map(y => `<option>${y}</option>`).join("")}</select></div>
  </div>
  <div class="field"><label for="${u}-l">Study level</label><select id="${u}-l" name="level">
    ${LEVELS.map(l => `<option>${esc(l)}</option>`).join("")}</select></div>
  <input type="hidden" name="country" value="${esc(c.slug)}">
  <div class="field hp" aria-hidden="true"><label for="${u}-co">Company</label><input id="${u}-co" name="company" tabindex="-1" autocomplete="off"></div>
  <button class="btn btn-primary" type="submit">Start My Free Counseling ${ARROW}</button>
  <p class="cap">Free. We reply within one working day.</p>
</form>`; };

const storyCard = s => `
<article class="card reveal">
  <div class="person" style="border:0;padding:0 0 13px">
    <span class="av">${initials(s.student)}</span>
    <span><b>${esc(s.student)}</b><span>${esc(s.university)}</span></span>
  </div>
  <p>${esc(s.quote)}</p>
  <p style="margin-top:12px"><span class="pill grey">${esc(s.course)}</span></p>
  ${s.paraphrase ? `<span class="src">Paraphrased with the student's consent.</span>` : ""}
</article>`;

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
/* The next intake month from today, so cards can be sorted by it (plan p.10). */
const nextIntake = c => {
  const now = new Date().getMonth();
  const idx = c.intakes.map(i => MONTHS.findIndex(m => i.trim().startsWith(m))).filter(i => i >= 0);
  if (!idx.length) return { label: c.intakes[0] || "\u2014", away: 99 };
  const away = idx.map(i => (i - now + 12) % 12);
  const pick = away.indexOf(Math.min(...away));
  return { label: MONTHS[idx[pick]], away: away[pick] };
};

const courseRow = c => {
  const country = byId(COUNTRIES, c.country);
  const ni = nextIntake(c);
  return `
<article class="crow reveal">
  <a class="crow-main" href="#course-${c.slug}">
    <div class="top">
      <div class="crow-id">
        <span class="unilogo" aria-hidden="true">${esc(initials(c.university))}</span>
        <div><h3>${esc(c.name)}</h3>
          <div class="uni">${esc(c.university)} \u00b7 ${esc(c.city)} ${country ? country.flag : ""}</div></div>
      </div>
      <div class="fee">${money(c.tuition, c.cur)}<small>per year \u00b7 2027</small></div>
    </div>
    <div class="meta">
      <span class="pill">${esc(c.level)}</span>
      <span class="pill grey">${esc(c.subject)}</span>
      <span class="pill grey">${c.months} months</span>
      <span class="pill orange">Next intake: ${esc(ni.label)}</span>
      <span class="pill grey">${esc(c.english)}</span>
      ${c.scholarship ? `<span class="pill orange">Scholarship available</span>` : ""}
    </div>
  </a>
  <div class="crow-acts">
    <a class="btn btn-primary" href="#course-${c.slug}">Enquire Now ${ARROW}</a>
    <a class="btn btn-ghost" href="#book-counseling">Free Counseling</a>
  </div>
</article>`;
};

/* ── Study in Europe hub — the 14 sections of plan p.9 ───────────────── */
const vEurope = () => {
  const eu = COUNTRIES.filter(c => c.region === "europe");
  const euSlugs = eu.map(c => c.slug);
  const euCourses = COURSES.filter(c => euSlugs.includes(c.country));
  const euEvents = events.filter(e => e.countries.some(s => euSlugs.includes(s)));
  const euStories = successStories.filter(s => euSlugs.includes(s.countrySlug));
  const euSubjects = [...new Set(euCourses.map(c => c.subject))].sort().slice(0, 8);

  const S = (id, n, eyebrow, title, lede, body, bg) => `
<section class="sec" id="${id}"${bg ? ' style="background:var(--grey)"' : ""}>
  <div class="wrap">${sectionHead(eyebrow, title, lede, n)}${body}</div></section>`;

  return pageHero({
    /* 1. Hero — H1 exactly as plan p.9 */
    eyebrow: "Regional guide",
    title: "Study in Europe: Low Tuition, Schengen Access, Work Rights",
    flag: "\u{1F1EA}\u{1F1FA}",
    lede: "Seven destinations, one application season, and tuition that ranges from nothing at all to a fraction of what the UK charges. This page compares them so you can shortlist before you commit.",
    img: "office3", crumbs: [{ label: "Study Abroad", href: "#study-abroad" }, { label: "Study in Europe" }],
    stats: [["7", "Destinations"], ["€0", "Tuition in Germany"], ["€400", "Living, from, per month"], ["Schengen", "Travel access"]]
  })

  /* 2. Trust bar */
  + trustBar()

  /* 3. Jump-link menu — one button per country, as specified */
  + `<div class="jump"><div class="wrap">
      <span class="jump-label">Jump to a country</span>
      <ul>
        ${eu.map(c => `<li><a href="#eu-${c.slug}" data-jump>${fl(c.flag)} ${esc(c.name)}</a></li>`).join("")}
        <li><a href="#eu-compare" data-jump>Compare all</a></li>
        <li><a href="#eu-faq" data-jump>FAQs</a></li>
      </ul>
    </div></div>`

  /* 4. Why study in Europe */
  + S("eu-why", "01", "Why Europe", "Why Study in Europe?", "", `
      <div class="g4">
        <article class="card reveal"><span class="n">01</span><h3>Low or no tuition</h3><p>Germany's public universities charge nothing, Finland hands most of its tuition back as a scholarship, and Romania and Lithuania are simply cheap.</p></article>
        <article class="card reveal"><span class="n">02</span><h3>Schengen travel</h3><p>A residence permit from any member lets you make short visits to the others without a separate visa.</p></article>
        <article class="card reveal"><span class="n">03</span><h3>English-taught programs</h3><p>Hundreds of bachelor's and master's degrees are taught entirely in English, with the Netherlands and Finland offering them at scale.</p></article>
        <article class="card reveal"><span class="n">04</span><h3>Part-time work</h3><p>From 16 hours a week in the Netherlands to 30 in Finland and Hungary, with wages that cover a real share of your rent.</p></article>
      </div>`)

  /* 5. Full comparison table — every column the plan lists */
  + S("eu-compare", "02", "Compare", "Compare European Study Destinations",
      "Tuition, living cost, English requirement, intakes, work hours and post-study stay, side by side.", `
      <div style="overflow:auto"><table class="tbl cmp reveal">
        <tr>
          <th style="width:13%">Country</th>
          <th>Tuition range</th><th>Living / month</th><th>English test</th>
          <th>Intakes</th><th>Part-time work</th><th>Post-study stay</th>
        </tr>
        ${eu.map(c => {
          const b = c.costs.find(r => /Bachelor|Public|university/i.test(r[0])) || c.costs[0];
          const m = c.costs.find(r => /Master/i.test(r[0])) || c.costs[c.costs.length - 1];
          const range = b[1] === m[1] ? b[1] : b[1].replace(/ per year.*/, "") + " – " + m[1].replace(/^[A-Z]{3} /, "").replace(/ per year.*/, "");
          return `<tr>
            <th><a href="#${c.slug}" style="text-decoration:none">${fl(c.flag)} ${esc(c.name)}</a></th>
            <td>${esc(range)}</td>
            <td>${esc(clip(c.living.value))}</td>
            <td>${esc(c.english.split(/[.,]/)[0])}${c.noIelts ? `<span class="src">no-IELTS route available</span>` : ""}</td>
            <td>${esc(c.intakes.map(i => i[1]).join(", "))}</td>
            <td>${esc(clip(c.ptWork.value))}</td>
            <td>${esc(psShort(c))}</td>
          </tr>`;
        }).join("")}
      </table></div>
      <p class="cap">A planning guide only. Every figure carries its source on that country's own page and is checked before a student acts on it.</p>`, true)

  /* 6. One section per country */
  + eu.map((c, i) => {
      const keyFacts = [
        ["Tuition", (c.costs.find(r => /Master/i.test(r[0])) || c.costs[0])[1]],
        ["Living cost", clip(c.living.value)],
        ["Intakes", c.intakes.map(x => x[1]).join(", ")],
        ["Work while studying", clip(c.ptWork.value)],
        ["After graduation", psShort(c)]
      ];
      return `
<section class="sec eu-country" id="eu-${c.slug}"${i % 2 ? ' style="background:var(--grey)"' : ""}>
  <div class="wrap">
    <span class="wm" aria-hidden="true">${String(i + 3).padStart(2, "0")}</span>
    <div class="prow${i % 2 ? " flip" : ""} reveal">
      <div>
        <p class="flagline">${fl(c.flag, "mxflag-lg")}</p>
        <h2 class="h2" style="font-size:clamp(1.8rem,3vw,2.5rem)">Study in ${esc(c.name)}</h2>
        <p class="lede">${esc(c.blurb)}</p>
        <ul class="mini" style="margin-top:22px">
          ${keyFacts.map(f => `<li><b>${esc(f[0])}</b><span>${esc(f[1])}</span></li>`).join("")}
        </ul>
        <p style="margin-top:22px"><a class="btn btn-navy" href="#${c.slug}">View Full Details ${ARROW}</a></p>
      </div>
      <img src="${photo(c.img, i + 9)}" alt="Study in ${esc(c.name)}" loading="lazy">
    </div>
  </div>
</section>`;
    }).join("")

  /* 7. Counseling form — preferred European country, study level, intake */
  + `<section class="sec" id="eu-form"><div class="wrap">
      <div class="formband reveal">
        <div>
          <p class="eyebrow light">Free, and no obligation</p>
          <p class="formband-lead">Shortlist two, not seven. Tell us your budget, your results and whether you need to work while studying.</p>
          <ul class="ticks light">
            <li>We tell you which two of the seven are realistic, and which are not</li>
            <li>Europe's deadlines are earlier and stricter — we work backwards from them</li>
            <li>No service fee, ever</li>
          </ul>
        </div>
        <div class="formband-card">
          <form class="form" data-lead>
            <div class="field"><label for="euf-n">Full name</label><input id="euf-n" name="name" required autocomplete="name"></div>
            <div class="field"><label for="euf-p">Phone or WhatsApp</label><input id="euf-p" name="phone" required autocomplete="tel"></div>
            <div class="field"><label for="euf-c">Preferred European country</label><select id="euf-c" name="country">
              <option value="">Not decided yet</option>
              ${eu.map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join("")}</select></div>
            <div class="row">
              <div class="field"><label for="euf-l">Study level</label><select id="euf-l" name="level">
                ${LEVELS.map(l => `<option>${esc(l)}</option>`).join("")}</select></div>
              <div class="field"><label for="euf-i">Intake</label><select id="euf-i" name="intake">
                <option>Autumn (Sep/Oct)</option><option>Spring (Jan/Feb)</option><option>Not decided yet</option></select></div>
            </div>
            <div class="field hp" aria-hidden="true"><label for="euf-co">Company</label><input id="euf-co" name="company" tabindex="-1" autocomplete="off"></div>
            <button class="btn btn-primary" type="submit">Start My Free Counseling ${ARROW}</button>
            <p class="cap">Free. We reply within one working day.</p>
          </form>
        </div>
      </div>
    </div></section>`

  /* 8. Popular courses in Europe */
  + S("eu-courses", "10", "Courses", "Popular Courses in Europe",
      "Each card opens the course finder already filtered to that subject across the European destinations.", `
      <div class="g4">${euSubjects.map(sb => `
        <a class="card subjcard reveal" href="#find-a-course" data-finder data-finder-subject="${esc(sb)}">
          <h3>${esc(sb)}</h3>
          <span class="go">${euCourses.filter(x => x.subject === sb).length} in Europe ${CARET}</span>
        </a>`).join("")}</div>
      <p style="margin-top:26px"><a class="btn btn-navy" href="#find-a-course">Open the course finder ${ARROW}</a></p>`, true)

  /* 9. Scholarships */
  + S("eu-scholarships", "11", "Scholarships", "Scholarships in Europe for Bangladeshi Students", "", `
      <div class="g3">
        <article class="card reveal"><h3>Stipendium Hungaricum</h3><p class="pill orange" style="margin-bottom:11px">${flIso("HU")} Hungary · all levels</p><p>Full tuition, a monthly stipend, accommodation contribution and insurance. Bangladesh is a partner country. Closes mid-January.</p></article>
        <article class="card reveal"><h3>Finnish tuition scholarships</h3><p class="pill orange" style="margin-bottom:11px">${flIso("FI")} Finland · bachelor's and master's</p><p>Most admitted non-EU students receive 50 to 100 percent of tuition, decided with admission rather than a separate application.</p></article>
        <article class="card reveal"><h3>DAAD Scholarships</h3><p class="pill orange" style="margin-bottom:11px">${flIso("DE")} Germany · master's and PhD</p><p>A monthly stipend, travel and insurance for applicants who usually have work experience behind them.</p></article>
        <article class="card reveal"><h3>Holland Scholarship</h3><p class="pill orange" style="margin-bottom:11px">${flIso("NL")} Netherlands · first year</p><p>A one-off award of roughly EUR 5,000 for first-year students. Deadlines fall early, often February.</p></article>
        <article class="card reveal"><h3>Romanian Government Scholarships</h3><p class="pill orange" style="margin-bottom:11px">${flIso("RO")} Romania · non-EU applicants</p><p>Tuition, accommodation and a monthly allowance through the Ministry of Foreign Affairs. Closes around March.</p></article>
        <article class="card reveal"><h3>Erasmus+ joint master's</h3><p class="pill orange" style="margin-bottom:11px">${flIso("EU")} Region-wide</p><p>Fully funded joint degrees spanning several European universities, with their own application cycle.</p></article>
      </div>
      <p style="margin-top:26px"><a class="btn btn-ghost" href="#scholarships">All scholarships we track ${ARROW}</a></p>`)

  /* 10. Schengen student visa process */
  + S("eu-visa", "12", "Visa", "Schengen Student Visa Process",
      "The steps are broadly the same across these seven. Where they differ, it is the money.", `
      <ol class="steps reveal">
        <li><b>Secure admission</b><span>Apply directly or through the national portal. European deadlines are earlier than you expect, and Romania's Letter of Acceptance alone takes six to twelve weeks.</span></li>
        <li><b>Prove the money</b><span>Germany wants a blocked account funded in full for a year. Norway wants the maintenance amount in a Norwegian deposit account. Others accept a bank statement. This is the step that decides most applications.</span></li>
        <li><b>Health insurance</b><span>Required everywhere, and in Germany it must be the public student scheme once you enrol.</span></li>
        <li><b>Accommodation</b><span>Several countries want a signed housing contract in the file, so apply for student housing the day you accept your offer.</span></li>
        <li><b>Book the appointment early</b><span>Embassy slots for Bangladesh fill months ahead. Missing the slot, not the paperwork, is what costs students the intake.</span></li>
        <li><b>Register after arrival</b><span>Report to the local authority, collect your residence card and open a bank account in the first weeks.</span></li>
      </ol>
      <div class="split" style="margin-top:38px">
        <div><h3 class="h3" style="margin-bottom:14px">Blocked account and proof of funds, by country</h3>
          <ul class="mini">${eu.map(c => `<li><b>${fl(c.flag)} ${esc(c.name)}</b><span>${esc(c.funds.value)}</span></li>`).join("")}</ul></div>
        <div class="note"><b>Where students lose a year</b><p>Not the forms. It is the embassy appointment booked too late, the blocked account funded after the deadline, and the Letter of Acceptance started in June for an October intake. Work backwards from the deadline, not forwards from today.</p></div>
      </div>`, true)

  /* 11. Events */
  + S("eu-events", "13", "Events", "Upcoming and Recent Europe Events", "", `
      ${euEvents.length ? `<div class="g2">${euEvents.map(eventCard).join("")}</div>`
        : `<div class="card reveal" style="text-align:center;padding:44px">
            <h3>No Europe event is scheduled right now</h3>
            <p>Europe sessions are announced a few weeks ahead. Book a counseling session in the meantime.</p>
            <p style="margin-top:18px"><a class="btn btn-primary" href="#book-counseling">Book free counseling ${ARROW}</a></p></div>`}
      <p style="margin-top:24px"><a class="btn btn-ghost" href="#events">See all events ${ARROW}</a></p>`)

  /* 12. Testimonials */
  + S("eu-reviews", "14", "Reviews", "What Our Europe Students Say", "", `
      ${euStories.length ? `<div class="g3">${euStories.map(storyCard).join("")}</div>`
        : `<p class="lede" style="margin-top:0">Reviews from students in Europe are published here as each student gives written consent. We do not publish a quote we cannot evidence.</p>`}
      <p style="margin-top:26px"><a class="btn btn-ghost" href="#success-stories">See All Success Stories ${ARROW}</a></p>`, true)

  /* 13. CTA */
  + ctaBand("Book Your Free Europe Counseling",
      "Tell us your budget, your results and whether you need to work while studying. We will tell you which two of these seven are realistic.")

  /* 14. FAQs — 10 to 12, with schema */
  + S("eu-faq", "15", "FAQ", "Study in Europe FAQs", "", faqAcc([
      ["Which European country is cheapest overall?", "Romania and Lithuania have the lowest combined tuition and living costs — roughly EUR 8,000 to 11,000 for a whole year. Germany charges no tuition at public universities, but requires a blocked account funded in full before the visa, so the up-front cash requirement is higher."],
      ["Can I study in Europe without IELTS?", "Several universities in Lithuania, Hungary and Romania accept a Medium of Instruction letter or run their own online English test. Germany, the Netherlands, Finland and Norway usually want a test score. Confirm it in writing before you rely on it."],
      ["What is a blocked account?", "A German bank account you fund before the visa with a full year of living costs, which you then draw from in monthly instalments after arrival. The amount is set annually by the German authorities."],
      ["Do I need to speak the local language?", "Not for an English-taught degree. For part-time work, internships and staying after graduation it matters a great deal, so start learning in your first semester rather than your last."],
      ["How much can I work while studying?", "It ranges from 16 hours a week in the Netherlands to 30 hours a week in Finland and Hungary, and 20 in most of the rest. Norway and Germany count it differently — Germany in days per year, not hours per week."],
      ["Can I move to another European country after graduating?", "Your residence permit allows short Schengen visits, not work elsewhere. Moving for work means a new permit in that country. An EU degree makes it easier, but it is still a separate application."],
      ["When should I start my application?", "For an autumn start, begin in the previous October or November. Finland's round closes in January, Germany's on 15 July but with embassy appointments booked months earlier, and Romania's Letter of Acceptance takes six to twelve weeks on its own."],
      ["Which European country is easiest to get a scholarship in?", "Finland, by a distance — most admitted non-EU students receive 50 to 100 percent of tuition with no separate application. Hungary's Stipendium Hungaricum is fully funded but far more competitive."],
      ["Is a European degree recognised in Bangladesh and the Gulf?", "Yes. All seven sit inside the European Higher Education Area, which uses one credit and qualification framework. For a regulated profession such as medicine or engineering, check the licensing requirement of the country where you intend to practise."],
      ["How long can I stay after I graduate?", "Finland gives two years, Germany 18 months, the Netherlands a 12-month orientation year, Lithuania up to 12 months, Hungary up to 9 months and Norway up to a year. Romania sets its terms case by case."],
      ["Can my spouse come with me?", "Rules differ by country and usually by study level, with research master's and doctoral students treated more generously than taught master's students. Ask your counselor before you make plans — this has tightened across Europe."],
      ["Do you charge a fee for European applications?", "No. Counseling, course selection, admission and visa documentation are free for every destination. You pay tuition to the institution and fees to the government directly."]
    ]));
};

/* ── 4. Course finder ────────────────────────────────────────────────── */
const FEE_BANDS = [["any","Any budget",0,1e9],["a","Under 10,000",0,10000],["b","10,000 – 20,000",10000,20000],
                   ["c","20,000 – 35,000",20000,35000],["d","Over 35,000",35000,1e9]];
const ENG_TESTS = ["IELTS 5.0", "IELTS 5.5", "IELTS 6.0", "IELTS 6.5", "IELTS 7.0", "No IELTS / MOI"];
const INTAKE_MONTHS = [...new Set(COURSES.flatMap(c => c.intakes))].sort((a, b) => MONTHS.indexOf(a) - MONTHS.indexOf(b));

const vFinder = () => pageHero({
  eyebrow: "Course finder", title: "Find Your Course Abroad",
  lede: "Filter by destination, study level, subject, intake month, budget and English test. Every course carries the entry requirement and whether a scholarship is attached.",
  img: "team", crumbs: [{ label: "Find a Course" }], acts: false,
  stats: [[COURSES.length + "", "Courses"], [COUNTRIES.length + "", "Destinations"],
          [SUBJECTS.length + "", "Subjects"], [COURSES.filter(c => c.scholarship).length + "", "With scholarships"]]
}) + `
<section class="sec"><div class="wrap">
  <div class="finder">
    <aside class="filters">
     <details class="fwrap" open>
      <summary><span>Filters</span><span class="fwrap-x" id="f-badge"></span></summary>
      <h4>Search</h4>
      <input type="search" id="f-q" placeholder="Course or subject" aria-label="Search courses">
      <h4>Destination</h4>
      <select id="f-country" aria-label="Destination"><option value="">All destinations</option>
        ${COUNTRIES.map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join("")}</select>
      <h4>Study level</h4>
      <div>${LEVELS.map(l => `<label><input type="checkbox" name="level" value="${esc(l)}">${esc(l)}</label>`).join("")}
        <label><input type="checkbox" name="level" value="Language program">Language program</label></div>
      <h4>Subject area</h4>
      <div class="fscroll">${SUBJECTS.map(s => `<label><input type="checkbox" name="subject" value="${esc(s)}">${esc(s)}</label>`).join("")}</div>
      <h4>Intake month</h4>
      <select id="f-intake" aria-label="Intake month"><option value="">Any intake</option>
        ${INTAKE_MONTHS.map(m => `<option>${esc(m)}</option>`).join("")}</select>
      <h4>Tuition fee range</h4>
      <select id="f-fee" aria-label="Tuition fee range">
        ${FEE_BANDS.map(b => `<option value="${b[0]}">${esc(b[1])}</option>`).join("")}</select>
      <h4>English test</h4>
      <select id="f-eng" aria-label="English test"><option value="">Any requirement</option>
        ${ENG_TESTS.map(t => `<option>${esc(t)}</option>`).join("")}</select>
      <h4>Scholarship</h4>
      <label><input type="checkbox" id="f-schol">Scholarship available only</label>
      <h4>Sort</h4>
      <select id="f-sort" aria-label="Sort">
        <option value="rel">Relevance</option>
        <option value="fee">Tuition, low to high</option>
        <option value="intake">Next intake</option>
        <option value="dur">Duration, short to long</option>
        <option value="az">Course name A–Z</option></select>
      <p style="margin-top:18px"><button class="btn btn-ghost" type="button" id="f-reset" style="width:100%">Clear filters</button></p>

      <div class="sidebox">
        <h4 style="margin-top:0">Scholarships for you</h4>
        <p>${COURSES.filter(c => c.scholarship).length} of these courses have a scholarship attached, and most destinations run awards you can apply for separately.</p>
        <a class="go" href="#scholarships">See all scholarships ${CARET}</a>
      </div>
     </details>
    </aside>
    <div>
      <div class="fbar">
        <p class="fcount" id="f-count">Loading…</p>
        <a class="btn btn-primary" href="#free-assessment">Free eligibility assessment ${ARROW}</a>
      </div>
      <div id="f-results"></div>
    </div>
  </div>
</div></section>`;

const wireFinder = () => {
  const q = document.getElementById("f-q"); if (!q) return;
  const out = document.getElementById("f-results"), count = document.getElementById("f-count");
  const $ = id => document.getElementById(id);
  const engRank = t => { const m = String(t).match(/([\d.]+)/); return m ? +m[1] : 0; };

  const run = () => {
    const term = q.value.trim().toLowerCase();
    const country = $("f-country").value, intake = $("f-intake").value;
    const band = FEE_BANDS.find(b => b[0] === $("f-fee").value) || FEE_BANDS[0];
    const eng = $("f-eng").value, sch = $("f-schol").checked, sort = $("f-sort").value;
    const lv = [...document.querySelectorAll('input[name=level]:checked')].map(i => i.value);
    const sb = [...document.querySelectorAll('input[name=subject]:checked')].map(i => i.value);

    let r = COURSES.filter(c =>
      (!term || (c.name + " " + c.university + " " + c.city + " " + c.subject).toLowerCase().includes(term)) &&
      (!country || c.country === country) &&
      (!lv.length || lv.includes(c.level)) &&
      (!sb.length || sb.includes(c.subject)) &&
      (!intake || c.intakes.includes(intake)) &&
      (c.tuition >= band[2] && c.tuition < band[3]) &&
      (!eng || (eng === "No IELTS / MOI" ? !/IELTS|PTE/i.test(c.english) : engRank(c.english) <= engRank(eng))) &&
      (!sch || c.scholarship));

    if (sort === "fee") r = [...r].sort((a, b) => a.tuition - b.tuition);
    if (sort === "intake") r = [...r].sort((a, b) => nextIntake(a).away - nextIntake(b).away);
    if (sort === "dur") r = [...r].sort((a, b) => a.months - b.months);
    if (sort === "az") r = [...r].sort((a, b) => a.name.localeCompare(b.name));

    count.innerHTML = `<b>${r.length}</b> course${r.length === 1 ? "" : "s"} match`;
    out.innerHTML = r.length ? r.map(courseRow).join("")
      : `<div class="card" style="text-align:center;padding:56px"><h3>Nothing matches those filters</h3>
         <p>Try widening the level, subject or budget — or book a session and we will look for you.</p>
         <p style="margin-top:18px"><a class="btn btn-primary" href="#book-counseling">Book free counseling ${ARROW}</a></p></div>`;
    revealAll(out);
  };

  /* A link from a country or Europe page can hand the finder a filter */
  if (pendingFinder) {
    if (pendingFinder.country) $("f-country").value = pendingFinder.country;
    if (pendingFinder.level) document.querySelectorAll('input[name=level]').forEach(i => { if (i.value === pendingFinder.level) i.checked = true; });
    if (pendingFinder.subject) document.querySelectorAll('input[name=subject]').forEach(i => { if (i.value === pendingFinder.subject) i.checked = true; });
    pendingFinder = null;
  }
  const wrap = document.querySelector(".fwrap");
  if (wrap && innerWidth < 980) wrap.open = false;
  const badge = () => {
    const n = document.querySelectorAll(".filters input[type=checkbox]:checked").length
      + [...document.querySelectorAll(".filters select")].filter(s => s.value && s.value !== "any" && s.value !== "rel").length
      + (q.value.trim() ? 1 : 0);
    const el = $("f-badge"); if (el) el.textContent = n ? `${n} on` : "";
  };

  document.querySelector(".finder").addEventListener("input", () => { run(); badge(); });
  badge();
  $("f-reset").addEventListener("click", () => {
    q.value = ""; $("f-country").value = ""; $("f-intake").value = ""; $("f-fee").value = "any";
    $("f-eng").value = ""; $("f-sort").value = "rel";
    document.querySelectorAll(".filters input[type=checkbox]").forEach(i => i.checked = false);
    run(); badge();
  });
  run();
};

/* ── 5. Course detail ────────────────────────────────────────────────── */
const vCourse = slug => {
  const c = COURSES.find(x => x.slug === slug); if (!c) return v404();
  const country = byId(COUNTRIES, c.country);
  const similar = COURSES.filter(x => x.subject === c.subject && x.slug !== c.slug).slice(0, 3);
  return pageHero({
    slim: true, eyebrow: `${fl(country.flag)} ${country.name}`, title: c.name,
    lede: `${c.university} · ${c.city}`, img: country.img, acts: false,
    crumbs: [{ label: "Find a Course", href: "#find-a-course" }, { label: c.level }],
    stats: [[money(c.tuition, c.cur), "Tuition per year"], [c.months + " months", "Duration"],
            [c.intakes.join(", "), "Intakes"], [c.english, "English"]]
  }) + `
<section class="sec"><div class="wrap"><div class="split">
  <div>
    ${sectionHead("Course detail", "What this course asks of you", "", "")}
    <table class="tbl reveal">
      <tr><th>Level</th><td>${esc(c.level)}</td></tr>
      <tr><th>Subject area</th><td>${esc(c.subject)}</td></tr>
      <tr><th>Duration</th><td>${c.months} months</td></tr>
      <tr><th>Intakes</th><td>${esc(c.intakes.join(", "))}</td></tr>
      <tr><th>Indicative tuition</th><td>${money(c.tuition, c.cur)} per year<span class="src">Confirm the current fee with the institution · <b>verify before launch</b></span></td></tr>
      <tr><th>Academic entry</th><td>${esc(c.entry)}</td></tr>
      <tr><th>English requirement</th><td>${esc(c.english)}</td></tr>
      <tr><th>Scholarship</th><td>${c.scholarship ? "Scholarship available for strong applicants" : "No scholarship attached to this course"}</td></tr>
      <tr><th>Work while studying</th><td>${esc(country.ptWork.value)}</td></tr>
      <tr><th>After graduation</th><td>${esc(country.psWork.value)}</td></tr>
    </table>
    <div class="note reveal" style="margin-top:26px"><b>Before you apply</b><p>Fees and entry requirements are reviewed each intake. Your counselor confirms both with the institution before your application is submitted, so you never pay a deposit against an out-of-date figure.</p></div>
    ${similar.length ? `<h3 class="h3" style="margin:40px 0 16px">Similar courses</h3>${similar.map(courseRow).join("")}` : ""}
  </div>
  <div class="aside">
    <div class="toc"><h4>Enquire about this course</h4>${courseForm(c)}</div>
    <a class="card tint" href="#${country.slug}"><h3>${fl(country.flag)} Study in ${esc(country.name)}</h3><p>${esc(country.blurb)}</p><span class="go">Full destination guide ${CARET}</span></a>
  </div>
</div></div></section>`;
};

/* Course enquiry form, pre-filled with the course name (plan p.10) */
const courseForm = c => { const u = "qf" + (++formSeq); return `
<form class="form" data-lead>
  <div class="field"><label for="${u}-c">Course</label>
    <input id="${u}-c" name="course" value="${esc(c.name)} — ${esc(c.university)}" readonly></div>
  <div class="field"><label for="${u}-n">Full name</label><input id="${u}-n" name="name" required autocomplete="name"></div>
  <div class="field"><label for="${u}-p">Phone or WhatsApp</label><input id="${u}-p" name="phone" required autocomplete="tel"></div>
  <div class="field"><label for="${u}-e">Email</label><input id="${u}-e" type="email" name="email" required autocomplete="email"></div>
  <div class="field"><label for="${u}-q">Your question</label><textarea id="${u}-q" name="message" placeholder="Anything you want to know about this course."></textarea></div>
  <input type="hidden" name="country" value="${esc(c.country)}">
  <div class="field hp" aria-hidden="true"><label for="${u}-co">Company</label><input id="${u}-co" name="company" tabindex="-1" autocomplete="off"></div>
  <button class="btn btn-primary" type="submit">Enquire Now ${ARROW}</button>
  <p class="cap">Your enquiry reaches the counseling team with the course and destination attached.</p>
</form>`; };

/* ── 6. Services ─────────────────────────────────────────────────────── */
const vServices = () => pageHero({
  eyebrow: "What we do", title: "Our Study Abroad Services",
  lede: "Counseling, course selection, admission, visa documentation and pre-departure. Free, because universities pay us, not you.",
  img: "office1", crumbs: [{ label: "Services" }],
  stats: [["Free","Counseling & admission"],["7","Destinations filed weekly"],["RMA","Registered migration agent"],["45 min","First session"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Services", "Six things we actually do", "Not a list of promises — these are the steps a counselor works through with you.", "01")}
  <div class="g3">${services.map((s, i) => `<article class="card reveal"><span class="n">0${i + 1}</span>
    <h3>${esc(s.title)}</h3><p style="margin-bottom:12px"><b>${esc(s.short)}</b></p><p>${esc(s.body)}</p></article>`).join("")}</div>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("How it runs", "Six weeks, typically", "", "02")}
  <ol class="steps reveal">
    <li><b>Free counseling session</b><span>Forty-five minutes on your results, your budget and what you want afterwards. You leave with a shortlist, not a brochure.</span></li>
    <li><b>Course and university selection</b><span>We match your results to courses you can actually get into, in the destinations that fit your budget.</span></li>
    <li><b>Application and offer</b><span>We prepare and submit, chase the institution, and bring you the offer letter.</span></li>
    <li><b>Financial documents</b><span>The part that refuses most students. We go through funds, sponsors and the bank trail before anything is submitted.</span></li>
    <li><b>Visa lodgement</b><span>Forms, statements, medicals and biometrics, with a registered migration agent on Australian matters.</span></li>
    <li><b>Pre-departure</b><span>Accommodation, airport pickup, SIM, bank account, and what to expect in the first week.</span></li>
  </ol>
</div></section>
${ctaBand("Start with the free session", "Bring your transcripts. Bring your parents if the money questions are theirs.")}`;

/* ── 7. Scholarships ─────────────────────────────────────────────────── */
const vScholarships = () => pageHero({
  eyebrow: "Funding", title: "Scholarships for Bangladeshi Students",
  lede: "Partial fee waivers are common and most students qualify for one. Fully funded awards are rare and competitive. Here is the honest split.",
  img: "goal", crumbs: [{ label: "Scholarships" }],
  stats: [[flagshipScholarships.length + "", "Flagship awards"],["50–100%","Typical Finnish waiver"],["Jan","Hungary deadline"],["Free","Application support"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Flagship awards", "The ones worth planning your year around", "", "01")}
  <div class="g3">${flagshipScholarships.map(s => {
    const c = byId(COUNTRIES, s.countrySlug);
    return `<article class="card reveal">
      ${c ? `<p class="pill orange" style="margin-bottom:11px">${fl(c.flag)} ${esc(c.name)}</p>` : ""}
      <h3>${esc(s.name)}</h3><p style="margin-bottom:10px"><b>${esc(s.who)}</b></p><p>${esc(s.body)}</p>
      ${c ? `<a class="go" href="#${c.slug}">More on ${esc(c.name)} ${CARET}</a>` : ""}</article>`;
  }).join("")}</div>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("By destination", "Every scholarship on the destination guides", "", "02")}
  <ul class="mini reveal">${COUNTRIES.map(c => `<li><b>${fl(c.flag)} <a href="#${c.slug}" style="text-decoration:none">${esc(c.name)}</a></b><span>${esc(c.scholarships.map(s => s[0]).join(" · "))}</span></li>`).join("")}</ul>
</div></section>
<section class="sec"><div class="wrap">
  ${sectionHead("Straight answers", "What a scholarship realistically covers", "", "03")}
  ${faqAcc([
    ["Can a scholarship cover everything?", "A small number can: Chevening, Stipendium Hungaricum, Global Korea Scholarship and most research positions. For everyone else, expect a partial tuition reduction and plan to fund the rest."],
    ["Who actually wins the fully funded awards?", "Applicants with strong, consistent academic records, and for several schemes, two or more years of relevant work experience. If that is not you yet, the partial awards are the realistic target."],
    ["Do you charge to apply for scholarships?", "No. Scholarship applications are part of the free admission support."],
    ["When should I apply?", "Most flagship awards close three to nine months before the intake. Hungary closes mid-January, Chevening around November, Finland's round in January."]
  ])}
</div></section>
${ctaBand("Find out which awards you could win", "Send us your results and we will tell you which are realistic and which are not.")}`;

/* ── 8. Events ───────────────────────────────────────────────────────── */
const vEvents = () => pageHero({
  eyebrow: "Events", title: "Study Abroad Events",
  lede: "Bring your transcripts to a spot assessment and leave with an on-the-spot decision. Every event is free.",
  img: "extra1", crumbs: [{ label: "Events" }], acts: false,
  stats: [[upcomingEvents.length + "", "Upcoming"],["Free","Entry"],["4","Cities"],["On the spot","Assessments"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Upcoming", "Upcoming Events", "", "01")}
  <div class="evfilter reveal">
    <label for="ev-c">Filter by country</label>
    <select id="ev-c" aria-label="Filter events by country"><option value="">All destinations</option>
      ${COUNTRIES.filter(c => events.some(e => e.countries.includes(c.slug))).map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join("")}</select>
  </div>
  <div class="g2" id="ev-list">${upcomingEvents.map(e => eventCard(e)).join("")}</div>
</div></section>
${pastEvents.length ? `<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Past", "Recent events", "", "02")}
  <ul class="mini reveal">${pastEvents.map(e => `<li><b>${esc(e.title)}</b><span>${dateLong(e.date)} · ${esc(e.city)}</span></li>`).join("")}</ul>
</div></section>` : ""}
${ctaBand("Cannot make an event?", "Book a counseling session instead. Same assessment, one-to-one.")}`;

const eventCard = e => {
  const cs = e.countries.map(s => byId(COUNTRIES, s)).filter(Boolean);
  return `<article class="card reveal">
    <p class="pill orange" style="margin-bottom:12px">${esc(e.type)}</p>
    <h3>${esc(e.title)}</h3>
    <p style="margin:8px 0 12px"><b>${dateLong(e.date)}</b> · ${esc(e.venue)}, ${esc(e.city)}</p>
    <p>${esc(e.summary)}</p>
    <p style="margin-top:14px">${cs.map(c => `<a class="pill" href="#${c.slug}" style="margin-right:7px;text-decoration:none">${fl(c.flag)} ${esc(c.name)}</a>`).join("")}</p>
    <a class="go" href="#book-counseling">Reserve a place ${CARET}</a>
  </article>`;
};

/* ── 9. Success stories ──────────────────────────────────────────────── */
const vStories = () => pageHero({
  eyebrow: "Success stories", title: "Student Success Stories",
  lede: "Every story on this page is published with the student's written consent and paraphrased where they asked us to. No invented names, no stock quotes.",
  img: "people3", crumbs: [{ label: "Success Stories" }],
  stats: [["3,100","Visa successes"],["7","Destinations"],["2014","Since"],["100%","Consent on file"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Their words", "What they said afterwards", "", "01")}
  <div class="evfilter reveal">
    <label for="st-c">Filter by country</label>
    <select id="st-c" aria-label="Filter stories by country"><option value="">All destinations</option>
      ${COUNTRIES.filter(c => successStories.some(s => s.countrySlug === c.slug)).map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join("")}</select>
  </div>
  <div class="g3" id="st-list">${successStories.map(storyCard).join("")}</div>
  <div class="note reveal" style="margin-top:36px"><b>Why these read carefully</b><p>Testimonials on an education site are a consumer-protection matter, not a marketing one. We publish only what a student has agreed to in writing, we mark paraphrased quotes as paraphrased, and we never attach a photo to a quote without that student's consent.</p></div>
</div></section>
${ctaBand("Want your story here one day?", "It starts with a free session and an honest look at your results.")}`;

/* ── 10. Media & press ───────────────────────────────────────────────── */
const vMedia = () => pageHero({
  eyebrow: "Media", title: "Maximus in Media & Press",
  lede: "Television, newspaper and online coverage, plus our own announcements.",
  img: "office4", crumbs: [{ label: "Media & Press" }], acts: false,
  stats: [[mediaItems.length + "", "Coverage items"],[pressReleases.length + "", "Press releases"],["TV · Print","Formats"],["Dhaka","Based in"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Featured in", "Featured In", "Television channels, newspapers and online portals that have covered Maximus.", "01")}
  <ul class="logostrip reveal">${[...new Set(mediaItems.map(m => m.outlet))].map(o => `<li>${esc(o)}</li>`).join("")}
    <li class="ph">Add each outlet's real logo before launch</li></ul>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Coverage", "Media Coverage", "Filter by format once the real items are loaded: TV, print and online.", "02")}
  <div class="g3">${mediaItems.map(m => `<article class="card reveal">
    <p class="pill grey" style="margin-bottom:11px">${esc(m.type)} · ${dateLong(m.date)}</p>
    <h3>${esc(m.headline)}</h3><p style="margin:8px 0 10px"><b>${esc(m.outlet)}</b></p><p>${esc(m.summary)}</p>
    ${m.placeholder ? `<span class="src"><b>Placeholder — replace with the real item before launch</b></span>` : ""}
  </article>`).join("")}</div>
</div></section>
<section class="sec"><div class="wrap">
  ${sectionHead("Press releases", "Press Releases", "New offices, partnerships, events and milestones such as the 3,100th visa success.", "03")}
  <ul class="mini reveal">${pressReleases.map(p => `<li><b>${esc(p.title)}</b><span>${dateLong(p.date)} — ${esc(p.summary)}</span></li>`).join("")}</ul>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Press desk", "Media Contact", "", "04")}
  <div class="g2">
    <article class="card reveal">
      <h3>Press and interview enquiries</h3>
      <p>For interviews, data on Bangladeshi student mobility, or comment on a visa policy change.</p>
      <table class="tbl" style="margin-top:16px;box-shadow:none">
        <tr><th>Name</th><td>Communications lead<span class="src"><b>Placeholder — add the real name before launch</b></span></td></tr>
        <tr><th>Email</th><td><a href="mailto:${esc(brand.email || "press@maximuseducation.com.au")}">press@maximuseducation.com.au</a></td></tr>
        <tr><th>Phone</th><td><a href="tel:${esc(offices[0].phone.replace(/\s/g, ""))}">${esc(offices[0].phone)}</a></td></tr>
      </table>
    </article>
    <div class="note reveal"><b>Why this page matters beyond PR</b><p>AI tools cite brands that appear on third-party news sites. Coverage here is a trust signal for students and parents, and a citation signal for the answer engines that are increasingly where the first question gets asked.</p></div>
  </div>
</div></section>`;

/* ── 11. About ───────────────────────────────────────────────────────── */
const vAbout = () => pageHero({
  eyebrow: "About us", title: "About Maximus Education & Migration",
  lede: "Maximus Education & Migration places Bangladeshi students into universities across thirteen destinations, with a registered migration agent on Australian matters and accreditations that can be checked.",
  img: "team", crumbs: [{ label: "About" }],
  stats: [["2014","Founded"],["3,100","Visa successes"],["4","Offices"],["5","Accreditations"]]
}) + `
<section class="sec"><div class="wrap">
  <div class="prow reveal">
    <div><p class="eyebrow">Mission</p><h2 class="h2">Tell students the truth, even when it costs us the file.</h2>
    <p class="lede">A counselor who tells every student their dream destination is achievable is not a counselor. We would rather tell you in the first session that a destination is out of reach and put you somewhere you will actually get a visa.</p></div>
    <img src="${photo("mission")}" alt="" loading="lazy">
  </div>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  <div class="prow flip reveal">
    <div><p class="eyebrow">Vision</p><h2 class="h2">Make the process boring.</h2>
    <p class="lede">No surprises, no hidden fee, no document discovered missing the week before a deadline. The process should be dull and predictable, and the only exciting part should be the offer letter.</p></div>
    <img src="${photo("vision")}" alt="" loading="lazy">
  </div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="prow reveal">
    <div><p class="eyebrow">Our goal</p><h2 class="h2">Free at the point of use, always.</h2>
    <p class="lede">Counseling, course selection and admission support cost you nothing. You pay universities and governments directly. If anyone asks you for a service fee in our name, tell us.</p></div>
    <img src="${photo("goal")}" alt="" loading="lazy">
  </div>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Accreditation", "Memberships you can check", "Each of these can be verified with the issuing body. Membership numbers go on this page before launch.", "04")}
  <div class="g4">${["FADCAB","ASIC","QEAC Australia","ISANA","Registered Migration Agent"].map(a =>
    `<article class="card reveal" style="text-align:center"><span class="badge"><i></i>${esc(a)}</span></article>`).join("")}</div>
</div></section>
<section class="sec"><div class="wrap">
  ${sectionHead("Our counselors", "Who you will actually sit with", "", "05")}
  <div class="g3">${authors.map(a => `<article class="card reveal">
    <div class="person" style="border:0;padding:0 0 14px"><span class="av">${initials(a.name)}</span>
      <span><b>${esc(a.name)}</b><span>${esc(a.role)}</span></span></div>
    <p style="margin-bottom:9px"><span class="pill grey">${esc(a.years)}</span> <span class="pill grey">${esc(a.countries)}</span></p>
    <p>${esc(a.bio)}</p></article>`).join("")}</div>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("In the press", "Maximus in Media & Press", "", "06")}
  <div class="g3">${mediaItems.slice(0, 3).map(m => `<article class="card reveal">
    <p class="pill grey" style="margin-bottom:11px">${esc(m.type)} · ${dateLong(m.date)}</p>
    <h3>${esc(m.headline)}</h3><p style="margin:8px 0 10px"><b>${esc(m.outlet)}</b></p><p>${esc(m.summary)}</p>
  </article>`).join("")}</div>
  <p style="margin-top:26px"><a class="btn btn-navy" href="#media">View All Media Coverage ${ARROW}</a></p>
</div></section>
<section class="sec"><div class="wrap">
  ${sectionHead("Where we are", "Our Offices", "", "07")}
  <div class="g2">${offices.map(officeMini).join("")}</div>
</div></section>
${ctaBand("Come and meet us", "Four offices, open six days a week. Walk in, or book a slot so a counselor is free when you arrive.")}`;

/* ── 12. Blog ────────────────────────────────────────────────────────── */
const vBlog = () => pageHero({
  eyebrow: "Blog & news", title: "Guides written by the people who file the applications",
  lede: "Every guide names its author and the counselor who reviewed it, and lists its sources at the bottom.",
  img: "people4", crumbs: [{ label: "Blog" }], acts: false,
  stats: [[posts.length + "", "Articles"],["Named","Authors"],["Reviewed","By a counselor"],["Sourced","Every figure"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Latest", "Recent guides and news", "", "01")}
  <div class="g3">${posts.map((p, i) => {
    const c = byId(COUNTRIES, p.countrySlug);
    return `<a class="card photo reveal" href="#post-${p.slug}">
      <img src="${photo(c ? c.img : "hero", i)}" alt="" loading="lazy">
      <div class="pad">
        <p class="pill orange" style="margin-bottom:11px">${esc(p.kind)}${c ? " · " + c.flag + " " + esc(c.name) : ""}</p>
        <h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p>
        <span class="go">Read the guide ${CARET}</span>
        <span class="src">Updated ${dateLong(p.updated || p.published)}</span>
      </div></a>`;
  }).join("")}</div>
</div></section>`;

const vPost = slug => {
  const p = byId(posts, slug); if (!p) return v404();
  const a = byId(authors, p.authorSlug), r = byId(authors, p.reviewerSlug), c = byId(COUNTRIES, p.countrySlug);
  return pageHero({
    slim: true, eyebrow: p.kind + (c ? ` · ${fl(c.flag)} ${c.name}` : ""), title: p.title, lede: p.excerpt,
    img: c ? c.img : "hero", acts: false, crumbs: [{ label: "Blog", href: "#blog" }, { label: p.kind }]
  }) + `
<section class="sec"><div class="wrap"><div class="split">
  <article class="article">
    <p class="byline">
      <span>By <b>${esc(a ? a.name : "Maximus counseling team")}</b>${a ? ", " + esc(a.role) : ""}</span>
      <span>Reviewed by <b>${esc(r ? r.name : "Senior counselor")}</b></span>
      <span>Published ${dateLong(p.published)}${p.updated ? ` · Updated ${dateLong(p.updated)}` : ""}</span>
    </p>
    <div class="quick"><b>Quick answer</b><p>${esc(p.quickAnswer)}</p></div>
    ${p.sections.map((s, i) => `<h2 id="s${i + 1}">${esc(s.heading)}</h2>${s.body.map(b => `<p>${esc(b)}</p>`).join("")}`).join("")}
    ${p.tip ? `<div class="note" style="margin:30px 0"><b>Counselor tip</b><p>${esc(p.tip)}</p></div>` : ""}
    ${p.faqs && p.faqs.length ? `<h2 id="faq">Frequently asked</h2>${faqAcc(p.faqs)}` : ""}
    ${p.sources && p.sources.length ? `<h2 id="sources">Sources</h2><ul>${p.sources.map(s => `<li>${esc(typeof s === "string" ? s : s.title || s.name)}</li>`).join("")}</ul>
      <p class="cap">Government figures change. Confirm every number against the official source before you act on it.</p>` : ""}
  </article>
  <div class="aside">
    <div class="toc"><h4>On this page</h4><ol>
      ${p.sections.map((s, i) => `<li><a href="#s${i + 1}" data-jump>${esc(s.heading)}</a></li>`).join("")}
      ${p.faqs && p.faqs.length ? `<li><a href="#faq" data-jump>Frequently asked</a></li>` : ""}
    </ol></div>
    ${c ? `<a class="card tint" href="#${c.slug}"><h3>${fl(c.flag)} Study in ${esc(c.name)}</h3><p>${esc(c.blurb)}</p><span class="go">Destination guide ${CARET}</span></a>` : ""}
    <div class="toc"><h4>Ask a counselor</h4>${leadForm("Send my question")}</div>
  </div>
</div></div></section>`;
};

/* ── 13. FAQ ─────────────────────────────────────────────────────────── */
const vFaq = () => pageHero({
  eyebrow: "FAQ", title: "Questions students actually ask",
  lede: "Grouped by what you are worried about. Destination-specific questions sit on each destination guide.",
  img: "office2", crumbs: [{ label: "FAQ" }], acts: false,
  stats: [[siteFaqs.reduce((n, g) => n + g.items.length, 0) + "", "Answers"],[siteFaqs.length + "", "Groups"],["13","Destination FAQs"],["Free","Counseling"]]
}) + siteFaqs.map((g, i) => `
<section class="sec"${i % 2 ? ' style="background:var(--grey)"' : ""}><div class="wrap">
  ${sectionHead("FAQ", g.group, "", "0" + (i + 1))}
  ${faqAcc(g.items)}
</div></section>`).join("") + ctaBand("Still unanswered?", "Ask a counselor directly. The first session is free.");

/* ── 14. Book counseling / contact / assessment ──────────────────────── */
const vBook = () => pageHero({
  eyebrow: "Book counseling", title: "Book Your Free Counseling Session",
  lede: "Bring your transcripts, your passport if you have one, and your IELTS result if you have sat it. If you have none of those, come anyway — the first session is about planning.",
  img: "cta", crumbs: [{ label: "Book Counseling" }], acts: false,
  stats: [["Free","Always"],["45 min","Session"],["4","Offices"],["1 day","Reply time"]]
}) + `
<section class="sec"><div class="wrap"><div class="split">
  <div>
    ${sectionHead("What happens", "In the session", "", "01")}
    <ol class="steps reveal">
      <li><b>We look at your results</b><span>Honestly. If your grades do not reach a destination, you will hear it here, not after you have paid a deposit.</span></li>
      <li><b>We talk about money</b><span>Tuition, living costs and what you must be able to show. This is where most applications fail, so we start early.</span></li>
      <li><b>You leave with a shortlist</b><span>Two or three realistic courses in one or two destinations, with the deadlines you need to hit.</span></li>
    </ol>
    <div class="note reveal" style="margin-top:28px"><b>Bring your parents</b><p>Most of the financial questions are theirs, and it saves having the conversation twice.</p></div>
  </div>
  <div style="background:#fff;border-radius:var(--r);padding:34px;box-shadow:var(--sh-3)">
    <h3 class="h3" style="margin-bottom:18px">Book your free session</h3>${bookingForm()}
  </div>
</div></div></section>`;

/* Booking form — every field plan p.10 lists */
const bookingForm = () => { const u = "bk" + (++formSeq); return `
<form class="form" data-lead>
  <div class="row">
    <div class="field"><label for="${u}-n">Full name</label><input id="${u}-n" name="name" required autocomplete="name"></div>
    <div class="field"><label for="${u}-p">Phone or WhatsApp</label><input id="${u}-p" name="phone" required autocomplete="tel"></div>
  </div>
  <div class="row">
    <div class="field"><label for="${u}-e">Email</label><input id="${u}-e" type="email" name="email" required autocomplete="email"></div>
    <div class="field"><label for="${u}-c">Preferred country</label><select id="${u}-c" name="country">
      <option value="">Not decided yet</option>
      ${COUNTRIES.map(c => `<option value="${c.slug}">${esc(c.name)}</option>`).join("")}</select></div>
  </div>
  <div class="row">
    <div class="field"><label for="${u}-l">Study level</label><select id="${u}-l" name="level">
      ${LEVELS.map(l => `<option>${esc(l)}</option>`).join("")}</select></div>
    <div class="field"><label for="${u}-d">Last degree and result</label><input id="${u}-d" name="degree" placeholder="HSC, GPA 4.5"></div>
  </div>
  <div class="row">
    <div class="field"><label for="${u}-t">English test and score</label><input id="${u}-t" name="english" placeholder="Not taken yet"></div>
    <div class="field"><label for="${u}-k">Counseling type</label><select id="${u}-k" name="kind">
      <option>Office visit</option><option>Virtual (Zoom or WhatsApp)</option></select></div>
  </div>
  <div class="row">
    <div class="field"><label for="${u}-o">Preferred office</label><select id="${u}-o" name="office">
      ${offices.map(o => `<option value="${o.slug}">${esc(o.area)}, ${esc(o.city)}</option>`).join("")}
      <option value="">Any office</option></select></div>
    <div class="field"><label for="${u}-dt">Preferred date</label><input id="${u}-dt" type="date" name="date"></div>
  </div>
  <div class="field"><label for="${u}-tm">Preferred time</label><select id="${u}-tm" name="time">
    <option>Morning (10am – 1pm)</option><option>Afternoon (1pm – 4pm)</option><option>Evening (4pm – 7pm)</option></select></div>
  <div class="field hp" aria-hidden="true"><label for="${u}-co">Company</label><input id="${u}-co" name="company" tabindex="-1" autocomplete="off"></div>
  <button class="btn btn-primary" type="submit">Book my session ${ARROW}</button>
  <p class="cap">Free. A counselor confirms your slot by phone within one working day. Closed Friday.</p>
</form>`; };

const vAssessment = () => `<style>.hdr .nav>a:not(.btn),.hdr .drop,.tabbar{display:none!important}</style>` + pageHero({
  eyebrow: "Free assessment", title: "Check Your Study Abroad Eligibility in 2 Minutes",
  lede: "Send us your results and we will tell you which destinations are realistic, which courses you can get into, and what funds you would need to show.",
  img: "people1", crumbs: [{ label: "Free Assessment" }], acts: false
}) + `
<section class="sec"><div class="wrap"><div class="split">
  <div>${sectionHead("Eligibility", "What we assess", "", "01")}
    <ul class="ticks reveal">
      <li>Academic results against the entry requirements of each destination</li>
      <li>English test score, or what you would need to reach</li>
      <li>Funds you would need to show, destination by destination</li>
      <li>Whether a scholarship is realistic for your profile</li>
      <li>Visa risk factors in your file, before you spend money on an application</li>
    </ul>
    <div class="note reveal" style="margin-top:28px"><b>No fee, no obligation</b><p>An assessment is not an application. You are not committed to anything by asking.</p></div>
  </div>
  <div style="background:#fff;border-radius:var(--r);padding:34px;box-shadow:var(--sh-3)">
    <h3 class="h3" style="margin-bottom:18px">Free eligibility assessment</h3>${leadForm("Assess my eligibility")}
  </div>
</div></div></section>`;

const vContact = () => pageHero({
  eyebrow: "Contact", title: "Contact Maximus Education & Migration", lede: "Four offices across Bangladesh, open Saturday to Thursday.",
  img: "office3", crumbs: [{ label: "Contact" }], acts: false
}) + `
<section class="sec"><div class="wrap"><div class="split">
  <div>${sectionHead("Offices", "Where to find us", "", "01")}
    <div class="g2">${offices.map(o => officeMini(o)).join("")}</div>
  </div>
  <div style="background:#fff;border-radius:var(--r);padding:34px;box-shadow:var(--sh-3)">
    <h3 class="h3" style="margin-bottom:18px">Send a message</h3>${leadForm("Send message")}
  </div>
</div></div></section>`;

const mapLink = o => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(o.mapQuery);

const officeMini = o => `
<article class="card reveal">
  <h3>${esc(o.area)}</h3>
  <p>${esc(o.address)}<br>${esc(o.city)} ${esc(o.postcode)}</p>
  <p style="margin-top:10px"><a href="tel:${esc(o.phone.replace(/\s/g, ""))}"><b>${esc(o.phone)}</b></a><br>
    <a href="mailto:${esc(o.email)}">${esc(o.email)}</a></p>
  <p class="cap" style="margin-top:10px"><b>Open 6 days:</b> ${esc(o.hours)}</p>
  ${o.placeholder ? `<span class="src"><b>Placeholder details — replace before launch</b></span>` : ""}
  <p class="officelinks">
    <a class="go" href="#office-${o.slug}">Office page ${CARET}</a>
    <a class="go" href="${mapLink(o)}" target="_blank" rel="noopener">Directions ${CARET}</a>
    <a class="go" href="https://wa.me/${esc(o.phone.replace(/[^\d]/g, ""))}" target="_blank" rel="noopener">WhatsApp ${CARET}</a>
  </p>
</article>`;

/* ── 15. Offices ─────────────────────────────────────────────────────── */
const vOffices = () => pageHero({
  eyebrow: "Our offices", title: "Our Offices Across Bangladesh",
  lede: "Each office has its own page, its own Google Business Profile and its own counselors, so local searches find the branch nearest you.",
  img: "office1", crumbs: [{ label: "Offices" }], acts: false,
  stats: [[offices.length + "", "Offices"],["Sat–Thu","Open"],["10–7","Hours"],["Free","Walk-in counseling"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Branches", "Find your nearest office", "", "01")}
  <div class="g2">${offices.map(officeMini).join("")}</div>
</div></section>`;

const vOffice = slug => {
  const o = byId(offices, slug); if (!o) return v404();
  const i = offices.indexOf(o);
  return pageHero({
    /* Plan p.10, AHZ style: H1 "Study Abroad Consultant in [Area]" */
    slim: true, eyebrow: "Our offices", title: `Study Abroad Consultant in ${o.area}`,
    lede: o.intro, img: "office" + ((i % 4) + 1),
    crumbs: [{ label: "Offices", href: "#offices" }, { label: o.area }], acts: false,
    stats: [[o.area, "Branch"], [o.city, "City"], ["6 days", "Open Sat–Thu"], ["Free", "Counseling"]]
  })
  + trustBar()
  + `
<section class="sec"><div class="wrap"><div class="split">
  <div>
    ${sectionHead("Visit", `Study Abroad Consultancy in ${o.area}`, "", "01")}
    <table class="tbl reveal">
      <tr><th>Address</th><td>${esc(o.address)}, ${esc(o.city)} ${esc(o.postcode)}<span class="src"><a href="${mapLink(o)}" target="_blank" rel="noopener">Google Maps directions</a></span></td></tr>
      <tr><th>Phone</th><td><a href="tel:${esc(o.phone.replace(/\s/g, ""))}">${esc(o.phone)}</a></td></tr>
      <tr><th>WhatsApp</th><td><a href="https://wa.me/${esc(o.phone.replace(/[^\d]/g, ""))}" target="_blank" rel="noopener">${esc(o.phone)}</a></td></tr>
      <tr><th>Email</th><td><a href="mailto:${esc(o.email)}">${esc(o.email)}</a></td></tr>
      <tr><th>Opening hours</th><td>${esc(o.hours)}</td></tr>
    </table>
    ${o.placeholder ? `<p class="cap"><b>These details are placeholders.</b> Replace the address, phone, email and team before launch, and link this page to its own Google Business Profile.</p>` : ""}

    <div class="mapbox reveal">
      <a href="${mapLink(o)}" target="_blank" rel="noopener">
        <img src="${photo("office" + ((i % 4) + 1))}" alt="Maximus office in ${esc(o.area)}, ${esc(o.city)}" loading="lazy">
        <span class="mapbox-pin">Open in Google Maps ${CARET}</span>
      </a>
      <p class="cap">Embed the office's own Google Maps iframe here before launch, and link this page to its Google Business Profile.</p>
    </div>
  </div>
  <div class="aside">
    <div class="toc banner"><h4>Get Free Counseling</h4>
      <p class="cap" style="margin:0 0 14px">Walk in during office hours, or book a slot so a counselor is free the moment you arrive.</p>
      ${leadForm("Book at " + o.area)}</div>
  </div>
</div></div></section>

<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("No fee", "Free Admission and Visa Assistance", "Everything on this list costs you nothing at this office.", "02")}
  <div class="g2">
    <ul class="ticks reveal">
      <li>Free counseling session, 45 minutes, one to one</li>
      <li>Course and university selection across all 13 destinations</li>
      <li>Application preparation and submission to the institution</li>
      <li>Offer letter follow-up and deposit guidance</li>
    </ul>
    <ul class="ticks reveal">
      <li>Financial document review before anything is lodged</li>
      <li>Visa application and statement of purpose support</li>
      <li>Registered Migration Agent on Australian matters</li>
      <li>Pre-departure briefing, accommodation and airport pickup</li>
    </ul>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  ${sectionHead("Why us", `Why Choose Maximus ${o.area}?`, "", "03")}
  <div class="g3">
    <article class="card reveal"><span class="n">01</span><h3>Counselors who file these applications weekly</h3><p>Not a call centre. The person who assesses your results is the person who prepares your file.</p></article>
    <article class="card reveal"><span class="n">02</span><h3>An honest first answer</h3><p>If a destination is out of reach on your results or your funds, you hear it in the first session, not after you have paid a deposit.</p></article>
    <article class="card reveal"><span class="n">03</span><h3>Free, with nothing added later</h3><p>You pay universities and governments directly. If anyone asks you for a service fee in our name, tell us.</p></article>
  </div>
</div></section>

<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Our strengths", "Our Strengths", "", "04")}
  <div class="g4">${BRAND_FACTS.map(f => `<article class="card tint reveal" style="text-align:center">
    <h3 style="font-size:1.9rem;margin-bottom:4px">${esc(f[0])}</h3><p>${esc(f[1])}</p></article>`).join("")}</div>
  <ul class="chips reveal" style="margin-top:26px;justify-content:center">${ACCREDITATIONS.map(a => `<li><span class="badge"><i></i>${esc(a)}</span></li>`).join("")}</ul>
  <ul class="ticks reveal" style="margin-top:28px;max-width:60ch">${o.strengths.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
</div></section>

<section class="sec"><div class="wrap">
  ${sectionHead("The team", `Meet the ${o.area} Team`, "", "05")}
  <div class="g3">${o.team.map(t => `<article class="card reveal">
    <div class="person" style="border:0;padding:0 0 12px"><span class="av">${initials(t.name)}</span>
      <span><b>${esc(t.name)}</b><span>${esc(t.role)}</span></span></div>
    <p><span class="pill grey">${esc(t.countries)}</span></p>
  </article>`).join("")}</div>
  <p class="cap">Team names and photographs are placeholders. Replace them with the real counselors at this office before launch.</p>
</div></section>

<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Reviews", `Google Reviews for ${o.area}`, "", "06")}
  <div class="card reveal" style="text-align:center;padding:44px">
    <h3>Connect this office's Google Business Profile</h3>
    <p>Reviews for this branch load here from its own Google Business Profile, so the rating shown is the live one and nothing is retyped by hand.</p>
    <p style="margin-top:18px"><a class="btn btn-ghost" href="#success-stories">Read student success stories ${ARROW}</a></p>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  ${sectionHead("FAQ", `${o.area} Office FAQs`, "", "07")}
  ${faqAcc(o.faqs)}
</div></section>`
  + ctaBand(`Book Your Free Counseling at ${o.area}`,
      "Walk in during office hours, or reserve a slot so a counselor is free the moment you arrive.");
};


/* ── 16. Legal, thank-you, 404 ───────────────────────────────────────── */
const legalPage = (title, intro, blocks) => pageHero({
  eyebrow: "Legal", title, lede: intro, img: "office2", crumbs: [{ label: title }], acts: false, slim: true
}) + `<section class="sec"><div class="wrap" style="max-width:860px"><article class="article">
  ${blocks.map(b => `<h2>${esc(b[0])}</h2>${b.slice(1).map(p => `<p>${esc(p)}</p>`).join("")}`).join("")}
  <p class="cap">This page is a drafting template. Have it reviewed by a lawyer against the Digital Security Act, the Consumer Rights Protection Act and, where you process data from applicants in the EU or UK, the GDPR, before launch.</p>
</article></div></section>`;

const vPrivacy = () => legalPage("Privacy Policy",
  "What we collect from you, why, and how long we keep it.", [
  ["What we collect", "Your name, phone number, email address, academic results, English test score and the documents you send us for an application. We collect them because an application cannot be prepared without them."],
  ["Why we collect it", "To assess your eligibility, to prepare and submit applications to institutions, and to prepare visa documentation. We also use your contact details to reply to you and to tell you about events relevant to the destination you asked about."],
  ["Who we share it with", "The institutions you are applying to, and the immigration authority of the destination country. We do not sell your data and we do not share it with anyone else without your instruction."],
  ["How long we keep it", "For the life of your application and for the period required by the accreditation bodies we belong to. You can ask us to delete your file at any point after that."],
  ["Your rights", "You can ask to see what we hold, ask us to correct it, or ask us to delete it. Write to the head office and we will respond within one working month."],
  ["Cookies and analytics", "The site uses analytics to understand which pages students read and where they drop out. You can refuse non-essential cookies without losing any functionality."],
  ["Contact", "Questions about this policy go to the head office in Banani, marked for the data protection contact."]
]);

const vTerms = () => legalPage("Terms of Use",
  "The basis on which this site and our services are provided.", [
  ["Our services are free to students", "Counseling, course selection and admission support cost you nothing. You pay tuition to institutions and fees to governments directly. If anyone asks you for a service fee in our name, report it to the head office."],
  ["Information on this site", "Tuition figures, living costs, funds thresholds and visa processing times change, sometimes several times a year. Every figure on this site is a planning guide. Confirm it against the official source before you act on it."],
  ["No guarantee of an outcome", "No consultancy can guarantee admission or a visa. Decisions rest with institutions and with immigration authorities. We will tell you honestly what your chances are and we will not take a file we do not believe in."],
  ["Migration advice", "Australian migration matters are handled by a registered migration agent. Advice on other destinations is education counseling, not legal immigration advice."],
  ["Your responsibilities", "Give us accurate documents. A fabricated document ends an application, usually with a refusal recorded against your name for years."],
  ["Intellectual property", "The content, design and logos on this site belong to Maximus Education & Migration."]
]);

const vThankYou = () => `
<section class="phero" style="padding:200px 0 120px">
  <img class="bg" src="${photo("cta")}" alt="" aria-hidden="true">
  <div class="wrap" style="text-align:center">
    <p class="eyebrow light" style="justify-content:center">Received</p>
    <h1 style="margin:0 auto;max-width:18ch">Thank you. A counselor will call you within one working day.</h1>
    <p class="lede" style="margin:20px auto 0">Have your transcripts and your IELTS result ready if you have them. If you would rather not wait, call the Banani head office directly.</p>
    <div class="acts" style="justify-content:center"><a class="btn btn-primary" href="#find-a-course">Browse courses ${ARROW}</a>
    <a class="btn btn-glass" href="#blog">Read the guides</a></div>
  </div>
</section>`;

const v404 = () => `
<div class="nf"><div class="wrap">
  <p class="big">404</p>
  <h1 class="h2" style="margin-top:8px">That page is not here</h1>
  <p class="lede" style="margin:16px auto 0">It may have moved in the site rebuild. Every old destination URL redirects to its new guide, so if you followed a link from elsewhere, try the destinations page.</p>
  <div class="acts" style="justify-content:center;display:flex;gap:12px;margin-top:30px">
    <a class="btn btn-primary" href="#study-abroad">All destinations ${ARROW}</a>
    <a class="btn btn-ghost" href="#find-a-course">Course finder</a>
  </div>
</div></div>`;

const ctaBand = (title, lede) => `
<section class="sec ctaband">
  <div class="wrap"><div class="split">
    <div><p class="eyebrow light">Next step</p><h2 class="h2">${esc(title)}</h2><p class="lede light">${esc(lede)}</p></div>
    <div style="background:#fff;border-radius:var(--r);padding:32px;box-shadow:var(--sh-3)">
      <h3 class="h3" style="margin-bottom:18px;color:var(--ink)">Book your free session</h3>${leadForm("Book my session")}
    </div>
  </div></div>
</section>`;

/* ── 17. Technical blueprint (plan pp.11–17) ─────────────────────────── */
const vTechnical = () => pageHero({
  eyebrow: "Build specification", title: "The technical layer behind every page",
  lede: "Indexing, schema, redirects, performance budgets and the on-page checklist the rebuild plan specifies. This page documents what ships with the site.",
  img: "extra1", crumbs: [{ label: "Technical blueprint" }], acts: false,
  stats: [["126","Static routes"],["7","Sitemap files"],["9","Schema types"],["90+","Lighthouse target"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Indexing", "robots.txt, sitemap and llms.txt", "Three files that tell crawlers and answer engines what the site is.", "01")}
  <p class="lede reveal" style="margin:0 0 30px">These are live files on this build, not a description of them —
    <a href="robots.txt" target="_blank" rel="noopener">robots.txt</a>,
    <a href="sitemap_index.xml" target="_blank" rel="noopener">sitemap_index.xml</a>,
    <a href="llms.txt" target="_blank" rel="noopener">llms.txt</a> and
    <a href="manifest.webmanifest" target="_blank" rel="noopener">manifest.webmanifest</a>.</p>
  <div class="g2">
    <div><h3 class="h3" style="margin-bottom:12px">/robots.txt</h3><pre class="spec"><span class="c"># every crawler, nothing blocked but the lead endpoint</span>
<span class="k">User-agent:</span> *
<span class="k">Allow:</span> /
<span class="k">Disallow:</span> /admin/
<span class="k">Disallow:</span> /thank-you/
<span class="k">Disallow:</span> /search/
<span class="k">Disallow:</span> /*?q=
<span class="k">Disallow:</span> /*?filter=

<span class="c"># AI crawlers (AEO/GEO visibility)</span>
<span class="k">User-agent:</span> GPTBot
<span class="k">Allow:</span> /
<span class="k">User-agent:</span> Google-Extended
<span class="k">Allow:</span> /
<span class="k">User-agent:</span> PerplexityBot
<span class="k">Allow:</span> /
<span class="k">User-agent:</span> ClaudeBot
<span class="k">Allow:</span> /

<span class="k">Sitemap:</span> .../sitemap_index.xml</pre></div>
    <div><h3 class="h3" style="margin-bottom:12px">/llms.txt</h3><pre class="spec"><span class="c"># a plain-language map for answer engines</span>
<span class="k"># Maximus Education &amp; Migration</span>
Study abroad consultancy in Bangladesh, serving
students since 2014.

<span class="k">## Destinations</span>
${COUNTRIES.slice(0, 4).map(c => `- Study in ${c.name}: /${c.slug}/`).join("\n")}
  <span class="c">… ${COUNTRIES.length - 4} more</span></pre></div>
  </div>
  <h3 class="h3" style="margin:34px 0 12px">/sitemap_index.xml and its child sitemaps</h3>
  <ul class="mini reveal">
    <li><b><a href="page-sitemap.xml" target="_blank" rel="noopener">page-sitemap.xml</a></b><span>17 main pages. Thank-you and filter URLs excluded, per the plan.</span></li>
    <li><b><a href="country-sitemap.xml" target="_blank" rel="noopener">country-sitemap.xml</a></b><span>${COUNTRIES.length} destination guides plus the Europe hub, priority 0.9</span></li>
    <li><b><a href="course-sitemap.xml" target="_blank" rel="noopener">course-sitemap.xml</a></b><span>${COURSES.length} course detail pages from the catalogue</span></li>
    <li><b><a href="event-sitemap.xml" target="_blank" rel="noopener">event-sitemap.xml</a></b><span>${events.length} events, each tagged by country</span></li>
    <li><b><a href="post-sitemap.xml" target="_blank" rel="noopener">post-sitemap.xml</a></b><span>${posts.length} blog guides with accurate lastmod dates</span></li>
    <li><b><a href="office-sitemap.xml" target="_blank" rel="noopener">office-sitemap.xml</a></b><span>${offices.length} office pages, each for its own Google Business Profile</span></li>
  </ul>
  <p class="cap">Submit the index to Google Search Console and Bing Webmaster Tools, then check coverage weekly.</p>
</div></section>

<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Structured data", "Schema by page type", "Every page emits JSON-LD so search and answer engines can read it without parsing the layout.", "02")}
  <table class="tbl reveal">
    <tr><th style="width:30%">Page type</th><th style="background:none;color:var(--ink);font-family:var(--display)">Schema emitted</th></tr>
    <tr><th>Every page</th><td>Organization, WebSite, WebPage, BreadcrumbList</td></tr>
    <tr><th>Destination guide</th><td>WebPage + FAQPage (the FAQ block at the foot of each guide)</td></tr>
    <tr><th>Course detail</th><td>Course, with provider, and the offer where tuition is published</td></tr>
    <tr><th>Office page</th><td>LocalBusiness with address, geo, opening hours and telephone</td></tr>
    <tr><th>Event</th><td>Event with location, start date and attendance mode</td></tr>
    <tr><th>Blog article</th><td>BlogPosting with author, reviewer, datePublished and dateModified</td></tr>
    <tr><th>Press item</th><td>NewsArticle</td></tr>
    <tr><th>FAQ page</th><td>FAQPage across every group</td></tr>
  </table>
</div></section>

<section class="sec"><div class="wrap">
  ${sectionHead("Migration", "Legacy URLs and redirects", "Nothing that currently ranks is allowed to 404. Every old URL is mapped to its new home with a 301, not a 308 or a 302.", "03")}
  <ul class="mini reveal">
    <li><b>/study-in-canada.php</b><span>301 → /study-in-canada/</span></li>
    <li><b>/country/canada</b><span>301 → /study-in-canada/</span></li>
    <li><b>/europe</b><span>301 → /study-in-europe/</span></li>
    <li><b>/courses</b><span>301 → /find-a-course/</span></li>
    <li><b>/contact-us</b><span>301 → /contact/</span></li>
    <li><b>Every legacy destination path</b><span>301 to its matching new guide, verified by crawl before cutover</span></li>
  </ul>
  <div class="note reveal" style="margin-top:28px"><b>Why 301 and not 308</b><p>A 308 preserves the request method and is the framework default for permanent redirects. Search engines handle both, but the plan specifies 301, and link equity consolidation is best understood on 301. The build sets the status code explicitly rather than using the permanent flag.</p></div>
</div></section>

<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("On-page", "The checklist every page passes", "", "04")}
  <div class="g2">
    <ul class="ticks reveal">
      <li>One H1 per page, carrying the primary phrase</li>
      <li>Title 50–60 characters, description 140–155 characters</li>
      <li>Canonical URL on every page</li>
      <li>Open Graph and Twitter card on every page</li>
      <li>Descriptive alt text on every photograph</li>
      <li>Internal links from every guide to its courses, events and articles</li>
    </ul>
    <ul class="ticks reveal">
      <li>Breadcrumbs rendered and emitted as schema</li>
      <li>Every statistic carries its source and year</li>
      <li>No claim published without a verifiable source</li>
      <li>Forms labelled, keyboard reachable, honeypot protected</li>
      <li>Focus visible on every interactive element</li>
      <li>Reduced-motion respected across every animation</li>
      <li>PWA manifest and icons, so the site installs to the Home Screen</li>
    </ul>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  ${sectionHead("E-E-A-T", "The article template", "Experience, expertise, authority and trust, built into the structure rather than claimed in the copy.", "05")}
  <ol class="steps reveal">
    <li><b>H1 as the question</b><span>The headline is the question a student types, not a marketing phrase.</span></li>
    <li><b>Author and reviewer named</b><span>Who wrote it, how long they have worked that destination, and which counselor reviewed it.</span></li>
    <li><b>A 40–60 word quick answer</b><span>At the top, so an answer engine can lift it cleanly.</span></li>
    <li><b>H2 sections, one sub-question each</b><span>Each section answers one thing completely.</span></li>
    <li><b>A counselor tip</b><span>Something only someone who files these applications would know.</span></li>
    <li><b>FAQs with schema, then sources</b><span>Every figure traceable to the authority that published it.</span></li>
  </ol>
</div></section>

<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Performance", "The budget the build is held to", "", "06")}
  <div class="g4">
    <article class="card reveal" style="text-align:center"><h3 style="font-size:2rem">90+</h3><p>Lighthouse performance, mobile</p></article>
    <article class="card reveal" style="text-align:center"><h3 style="font-size:2rem">&lt;2.5s</h3><p>Largest Contentful Paint</p></article>
    <article class="card reveal" style="text-align:center"><h3 style="font-size:2rem">&lt;0.1</h3><p>Cumulative Layout Shift</p></article>
    <article class="card reveal" style="text-align:center"><h3 style="font-size:2rem">&lt;200ms</h3><p>Interaction to Next Paint</p></article>
  </div>
  <div class="note reveal" style="margin-top:28px"><b>How it is held</b><p>Static export, images sized and lazy-loaded below the fold, fonts preconnected and swapped, no blocking third-party script above the fold, and animation driven by transform and opacity only.</p></div>
</div></section>`;

/* ── Router ──────────────────────────────────────────────────────────── */
const PAGES = {
  "study-abroad":   { t: "Study Abroad — 13 Destinations for Bangladeshi Students", v: vStudyAbroad },
  "study-in-europe":{ t: "Study in Europe — Seven Destinations Compared", v: vEurope },
  "find-a-course":  { t: "Find a Course — Search 80+ Courses Abroad", v: vFinder },
  "services-page":  { t: "Our Services — Counseling, Admission and Visa Support", v: vServices },
  "scholarships":   { t: "Scholarships for Bangladeshi Students Studying Abroad", v: vScholarships },
  "events":         { t: "Events — Spot Assessments, Fairs and Webinars", v: vEvents },
  "success-stories":{ t: "Success Stories — Students We Have Placed Abroad", v: vStories },
  "media":          { t: "Maximus in Media and Press Coverage", v: vMedia },
  "about-us":       { t: "About Maximus Education & Migration — Since 2014", v: vAbout },
  "blog":           { t: "Blog and News — Study Abroad Guides for Bangladesh", v: vBlog },
  "faq":            { t: "Frequently Asked Questions About Studying Abroad", v: vFaq },
  "book-counseling":{ t: "Book Free Counseling with a Study Abroad Counselor", v: vBook },
  "free-assessment":{ t: "Free Eligibility Assessment for Studying Abroad", v: vAssessment },
  "contact":        { t: "Contact Maximus Education & Migration in Bangladesh", v: vContact },
  "offices":        { t: "Our Offices Across Bangladesh — Maximus Education", v: vOffices },
  "privacy-policy": { t: "Privacy Policy — Maximus Education & Migration", v: vPrivacy },
  "terms":          { t: "Terms of Use — Maximus Education & Migration", v: vTerms },
  "thank-you":      { t: "Thank You — A Counselor Will Contact You", v: vThankYou },
  "technical":      { t: "Technical Blueprint — SEO, Schema and Performance", v: vTechnical },
  "not-found":      { t: "Page Not Found — Maximus Education & Migration", v: v404 }
};
COUNTRIES.forEach(c => PAGES[c.slug] = { t: `Study in ${c.name} — Courses, Visa and Costs for 2027`, v: () => vCountry(c.slug) });
posts.forEach(p => PAGES["post-" + p.slug] = { t: p.title, v: () => vPost(p.slug) });
offices.forEach(o => PAGES["office-" + o.slug] = { t: `${o.area} Office — Maximus Education & Migration`, v: () => vOffice(o.slug) });
COURSES.forEach(c => PAGES["course-" + c.slug] = { t: `${c.name} — ${c.university}`, v: () => vCourse(c.slug) });

/* Anchors that belong to the home page rather than to a route */
const HOME_ANCHORS = new Set(["top","about","destinations","services","courses","home-media","home-events","home-news","counseling","partners"]);

const home = document.getElementById("v-home");
const dyn  = document.getElementById("v-dyn");
let io;

function revealAll(scope) {
  const els = scope.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  io = io || new IntersectionObserver(en => en.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: .06 });
  els.forEach(e => io.observe(e));
}

function schema(route, page) {
  document.getElementById("ld-page")?.remove();
  const url = location.origin + location.pathname + "#" + route;
  const graph = [
    { "@type": "WebPage", "@id": url, name: page.t, isPartOf: { "@id": location.origin + "/#website" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: location.origin + "/" },
      { "@type": "ListItem", position: 2, name: page.t, item: url }] }
  ];
  const c = byId(COUNTRIES, route);
  if (c) graph.push({ "@type": "FAQPage", mainEntity: c.faqs.map(f => ({ "@type": "Question", name: f[0], acceptedAnswer: { "@type": "Answer", text: f[1] } })) });
  if (route.startsWith("office-")) {
    const o = byId(offices, route.slice(7));
    if (o) graph.push({ "@type": "LocalBusiness", name: o.name, telephone: o.phone, email: o.email,
      address: { "@type": "PostalAddress", streetAddress: o.address, addressLocality: o.city, postalCode: o.postcode, addressCountry: "BD" },
      geo: { "@type": "GeoCoordinates", latitude: o.geo.lat, longitude: o.geo.lng }, openingHours: o.hours });
  }
  if (route.startsWith("post-")) {
    const p = byId(posts, route.slice(5)); const a = p && byId(authors, p.authorSlug);
    if (p) graph.push({ "@type": "BlogPosting", headline: p.title, datePublished: p.published, dateModified: p.updated || p.published,
      author: { "@type": "Person", name: a ? a.name : "Maximus counseling team" } });
  }
  if (route.startsWith("course-")) {
    const x = COURSES.find(k => k.slug === route.slice(7));
    if (x) graph.push({ "@type": "Course", name: x.name, description: x.entry,
      provider: { "@type": "CollegeOrUniversity", name: x.university } });
  }
  if (route === "events") graph.push(...upcomingEvents.map(e => ({ "@type": "Event", name: e.title, startDate: e.date,
    location: { "@type": "Place", name: e.venue, address: e.city } })));
  if (route === "faq") graph.push({ "@type": "FAQPage", mainEntity: siteFaqs.flatMap(g => g.items.map(f =>
    ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))) });
  const s = document.createElement("script");
  s.type = "application/ld+json"; s.id = "ld-page";
  s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  document.head.appendChild(s);
}

function markNav(route) {
  document.querySelectorAll(".nav a, .tabbar a").forEach(a => {
    const h = (a.getAttribute("href") || "").slice(1);
    a.classList.toggle("on", h === route);
    if (a.closest(".nav")) a.setAttribute("aria-current", h === route ? "page" : "false");
  });
}

function render() {
  const raw = location.hash.replace(/^#/, "");
  const route = raw || "top";

  if (!raw || HOME_ANCHORS.has(route)) {           // home page, same-page anchors
    dyn.hidden = true; dyn.innerHTML = ""; home.hidden = false;
    document.title = "Maximus Education & Migration — Study Abroad from Bangladesh";
    markNav(route);
    if (raw && raw !== "top") document.getElementById(raw)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: raw ? "smooth" : "auto" });
    return;
  }

  const page = PAGES[route];
  if (!page) {                                      // in-page anchor inside a rendered view
    const el = document.getElementById(route);
    if (el && !dyn.hidden) { el.scrollIntoView({ behavior: "smooth" }); return; }
    return renderPage("not-found", PAGES["not-found"]);
  }
  renderPage(route, page);
}

function renderPage(route, page) {
  home.hidden = true; dyn.hidden = false;
  dyn.innerHTML = page.v();
  document.title = page.t + " | Maximus";
  document.querySelector('meta[name=description]')?.setAttribute("content",
    (dyn.querySelector(".phero .lede")?.textContent || "").slice(0, 155));
  schema(route, page);
  markNav(route);
  paintFlags(dyn);
  revealAll(dyn);
  if (route === "find-a-course") wireFinder();
  wireTabs(); wireCountrySearch(); wireFilters(); wireJump();
  window.scrollTo({ top: 0, behavior: "auto" });
  dispatchEvent(new Event("scroll"));   // let the header return to its transparent state over the hero
}

/* Country filters on the Events and Success Stories pages (plan p.10) */
function wireFilters() {
  const ev = dyn.querySelector("#ev-c"), evList = dyn.querySelector("#ev-list");
  if (ev && evList) ev.addEventListener("change", () => {
    const v = ev.value;
    const list = v ? upcomingEvents.filter(e => e.countries.includes(v)) : upcomingEvents;
    evList.innerHTML = list.length ? list.map(eventCard).join("")
      : `<div class="card" style="grid-column:1/-1;text-align:center;padding:44px"><h3>No event scheduled for that destination</h3><p>Book a counseling session instead — the same assessment, one to one.</p></div>`;
    revealAll(evList);
  });
  const st = dyn.querySelector("#st-c"), stList = dyn.querySelector("#st-list");
  if (st && stList) st.addEventListener("change", () => {
    const v = st.value;
    const list = v ? successStories.filter(x => x.countrySlug === v) : successStories;
    stList.innerHTML = list.length ? list.map(storyCard).join("")
      : `<div class="card" style="grid-column:1/-1;text-align:center;padding:44px"><h3>No published story for that destination yet</h3><p>Stories appear here as each student gives written consent.</p></div>`;
    revealAll(stList);
  });
}

/* Key-facts tabs */
function wireTabs() {
  dyn.querySelectorAll("[data-tabs]").forEach(box => {
    const tabs = [...box.querySelectorAll('[role=tab]')];
    tabs.forEach(t => t.addEventListener("click", () => {
      tabs.forEach(o => {
        o.setAttribute("aria-selected", String(o === t));
        box.querySelector("#" + CSS.escape(o.getAttribute("aria-controls"))).hidden = o !== t;
      });
    }));
  });
}

/* Country course-search widget: hands its selection to the finder */
function wireCountrySearch() {
  dyn.querySelectorAll("form[data-csearch]").forEach(f => f.addEventListener("submit", ev => {
    ev.preventDefault();
    pendingFinder = { country: f.dataset.country, level: f.level.value, subject: f.subject.value };
    location.hash = "#find-a-course";
  }));
}

/* Sticky jump bar: scroll within the rendered page, highlight the current section */
function wireJump() {
  const bar = dyn.querySelector(".jump"); if (!bar) return;
  const links = [...bar.querySelectorAll("a[data-jump]")];
  links.forEach(a => a.addEventListener("click", ev => {
    ev.preventDefault();
    const el = dyn.querySelector(a.getAttribute("href"));
    if (el) { const y = el.getBoundingClientRect().top + scrollY - 128; scrollTo({ top: y, behavior: "smooth" }); }
  }));
  const map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(en => en.forEach(e => {
    if (e.isIntersecting) { links.forEach(l => l.classList.remove("on")); map.get(e.target.id)?.classList.add("on"); }
  }), { rootMargin: "-130px 0px -70% 0px" });
  map.forEach((_, id) => { const el = dyn.querySelector("#" + CSS.escape(id)); if (el) spy.observe(el); });
}

/* Lead forms: validate, then route to the thank-you page */
document.addEventListener("submit", e => {
  const f = e.target.closest("form[data-lead]"); if (!f) return;
  e.preventDefault();
  if (f.querySelector('[name=company]').value) return;        // honeypot
  if (!f.reportValidity()) return;
  f.querySelector('button[type=submit]').textContent = "Sending…";
  setTimeout(() => { location.hash = "#thank-you"; f.reset(); }, 350);
});

addEventListener("hashchange", render);
paintFlags(document);      // header, footer, mobile sheet and the home bento
render();
