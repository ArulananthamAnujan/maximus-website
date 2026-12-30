/* Maximus — client router for every page in the rebuild plan.
   Flat hash routes (#study-in-canada, #find-a-course, #office-banani-dhaka).
   The home page stays in the document; every other page is rendered here. */
import { brand, COUNTRIES, COURSES, LEVELS, SUBJECTS } from "./data.js";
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
const psShort = c => {
  const v = c.psWork.value;
  const m = v.match(/(\d+(?:\s*to\s*\d+)?|one|two|three|four|five|six|nine|twelve|eighteen)[\s-]*(year|month)s?/i);
  if (m) {
    const n = NUMWORD[m[1].toLowerCase()] || m[1];
    return (/up to/i.test(v) ? "Up to " : "") + n + " " + m[2].toLowerCase() + (n === "1" ? "" : "s");
  }
  return /no general|no automatic/i.test(v) ? "Employer sponsor" : "See guide";
};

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
    ${flag ? `<span class="flagbig" aria-hidden="true">${flag}</span>` : ""}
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
    eyebrow: "Study abroad", title: "Thirteen destinations. One honest conversation about which fits you.",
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
    <p class="pill orange" style="margin-bottom:11px">${c.flag} ${esc(c.name)}</p>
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
        <th><a href="#${c.slug}" style="text-decoration:none">${c.flag} ${esc(c.name)}</a></th>
        <td>${esc(c.ptWork.value)}</td>
        <td>${esc(c.psWork.value)}</td>
        <td>${esc(c.costs[Math.min(1, c.costs.length - 1)][1])}</td>
      </tr>`).join("")}
    </table></div>
    <p class="cap">Figures are a planning guide only. Every one is marked for verification against the official immigration source before launch.</p>
  </div>
</section>`;

/* ── 2. Country page — the 22-section template ───────────────────────── */
const COUNTRY_SECTIONS = [
  ["intro","Overview"],["why","Why study here"],["edu","Education system"],["stats","Country facts"],
  ["weather","Weather"],["subjects","Popular subjects"],["unis","Top universities"],["costs","Tuition"],
  ["living","Cost of living"],["visa","Visa process"],["docs","Documents"],["funds","Proof of funds"],
  ["intakes","Intakes"],["english","English requirement"],["scholarships","Scholarships"],
  ["work","Work rights"],["sectors","Job sectors"],["cities","Cities"],["life","Student life"],
  ["courses","Courses"],["faqs","FAQ"],["next","Next step"]
];

const vCountry = slug => {
  const c = byId(COUNTRIES, slug);
  if (!c) return v404();
  const cs = COURSES.filter(x => x.country === slug).slice(0, 6);
  const sc = flagshipScholarships.filter(s => s.countrySlug === slug);
  const ev = events.filter(e => e.countries.includes(slug));
  const st = successStories.filter(s => s.countrySlug === slug);
  const ps = posts.filter(p => p.countrySlug === slug);

  const S = (id, n, eyebrow, title, lede, body, bg) => `
<section class="sec" id="${id}"${bg ? ' style="background:var(--grey)"' : ""}>
  <div class="wrap">${sectionHead(eyebrow, title, lede, n)}${body}</div>
</section>`;

  return pageHero({
    eyebrow: "Destination guide", title: `Study in ${c.name}`, lede: c.intro, img: c.img, flag: c.flag,
    crumbs: [{ label: "Study Abroad", href: "#study-abroad" },
             ...(c.region === "europe" ? [{ label: "Study in Europe", href: "#study-in-europe" }] : []),
             { label: c.name }],
    stats: [[c.intakes.length + "", "Intakes a year"],
            [c.costs[0][1].split(" ").slice(0, 2).join(" "), "From, tuition"],
            [psShort(c), "Stay after study"],
            [cs.length + "+", "Courses listed"]]
  }) + `
<div class="jump"><div class="wrap"><ul>
  ${COUNTRY_SECTIONS.map(([id, label]) => `<li><a href="#${id}" data-jump>${esc(label)}</a></li>`).join("")}
</ul></div></div>

${S("intro", "01", "Overview", `Why ${c.the} is on the list`, "", `
  <div class="split">
    <div><p class="lede" style="margin-top:0">${esc(c.intro)}</p>
      <ul class="ticks" style="margin-top:26px">${c.why.map(w => `<li><b>${esc(w[0])}.</b> ${esc(w[1])}</li>`).join("")}</ul>
    </div>
    <img src="${photo(c.img)}" alt="${esc(c.name)}" style="border-radius:var(--r);box-shadow:var(--sh-2);aspect-ratio:4/3;object-fit:cover;width:100%" loading="lazy">
  </div>`)}

${S("why", "02", "Three reasons", `What ${c.the} gives you that others do not`, "", `
  <div class="g3">${c.why.map((w, i) => `<article class="card reveal"><span class="n">0${i + 1}</span><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></article>`).join("")}</div>`, true)}

${S("edu", "03", "Education system", "How study is structured", "", `
  <div class="split"><table class="tbl reveal">${c.edu.map(fact).join("")}</table>
  <div class="note reveal"><b>Reading this table</b><p>Figures carrying a source line are the ones that change most often — intake dates, work-hour limits and funds thresholds. We mark every one of them so the counseling team re-checks it against the official source before a student acts on it.</p></div></div>`)}

${S("stats", "04", "Country facts", `${c.name} at a glance`, "", `
  <table class="tbl reveal">${c.stats.map(fact).join("")}</table>`, true)}

${S("weather", "05", "Weather", "What the year actually feels like", "Students underestimate this more than any other factor.", `
  <table class="tbl reveal">${c.weather.map(fact).join("")}</table>`)}

${S("subjects", "06", "Subjects", "What Bangladeshi students study here", "", `
  <ul class="chips reveal">${c.subjects.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`, true)}

${S("unis", "07", "Universities", "Institutions we place students into", "Ranking claims carry their source and year, and are checked before each intake.", `
  <div class="g3">${c.unis.map(u => `<article class="card reveal">
    <h3>${esc(u[0])}</h3><p style="margin-bottom:10px">${esc(u[1])}</p>
    <p class="pill grey">${esc(u[2])}</p>
    ${u[3] ? `<span class="src">Source: ${esc(u[4])}, ${esc(u[3])} · <b>verify before launch</b></span>` : ""}
  </article>`).join("")}</div>`)}

${S("costs", "08", "Tuition", "What a year costs", "", `
  <table class="tbl reveal">
    <tr><th>Level</th><th style="background:none;color:var(--ink);font-family:var(--display)">Tuition</th><th style="background:none;color:var(--ink);font-family:var(--display)">Note</th></tr>
    ${c.costs.map(r => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2] || "—")}</td></tr>`).join("")}
  </table>`, true)}

${S("living", "09", "Cost of living", "Living costs beyond tuition", "", `
  <table class="tbl reveal">${fact(c.living)}${fact(c.funds)}</table>`)}

${S("visa", "10", "Visa process", `The ${esc(c.visaName)}, step by step`, "", `
  <ol class="steps reveal">${c.visa.map(v => `<li><b>${esc(v[0])}</b><span>${esc(v[1])}</span></li>`).join("")}</ol>`, true)}

${S("docs", "11", "Documents", "What you need to have ready", "", `
  <div class="split"><ul class="ticks">${c.docs.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
  <div class="note"><b>Start collecting early</b><p>Transcripts, legalisation and police clearances take longer than students expect. Missing one document is the most common reason an application misses an intake.</p></div></div>`)}

${S("funds", "12", "Proof of funds", "The money question, answered plainly", "", `
  <table class="tbl reveal">${fact(c.funds)}${fact(c.processing)}</table>`, true)}

${S("intakes", "13", "Intakes", "When to apply", "", `
  <div class="g3">${c.intakes.map(i => `<article class="card reveal">
    <span class="n">${esc(i[0])}</span><h3>Starts ${esc(i[1])}</h3><p>${esc(i[2])}</p>
    ${i[3] ? `<p style="margin-top:9px"><span class="pill">${esc(i[3])}</span></p>` : ""}</article>`).join("")}</div>`)}

${S("english", "14", "English", "The test requirement", "", `
  <div class="g2"><article class="card tint reveal"><h3>Standard requirement</h3><p>${esc(c.english)}</p></article>
  <article class="card reveal"><h3>Without a test score</h3><p>${esc(c.noIelts || "A recognised English test is expected for this destination. Plan for IELTS or PTE from the start.")}</p></article></div>`, true)}

${S("scholarships", "15", "Scholarships", "Funding worth applying for", "", `
  <div class="g3">${c.scholarships.map(s => `<article class="card reveal"><h3>${esc(s[0])}</h3>
    <p class="pill orange" style="margin-bottom:11px">${esc(s[1])}</p><p>${esc(s[2])}</p></article>`).join("")}</div>
  ${sc.length ? `<p style="margin-top:26px"><a class="btn btn-ghost" href="#scholarships">All scholarships we track ${ARROW}</a></p>` : ""}`)}

${S("work", "16", "Work rights", "During study, and after", "", `
  <table class="tbl reveal">${fact(c.ptWork)}${fact(c.psWork)}</table>`, true)}

${S("sectors", "17", "Employment", "Where graduates find work", "", `
  <ul class="chips reveal">${c.sectors.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`)}

${S("cities", "18", "Cities", "Where to study", "", `
  <div class="g2">${c.cities.map((ct, i) => `<article class="card reveal"><span class="n">0${i + 1}</span><h3>${esc(ct[0])}</h3><p>${esc(ct[1])}</p></article>`).join("")}</div>`, true)}

${S("life", "19", "Student life", "Living there as a Bangladeshi student", "", `
  <div class="split"><p class="lede" style="margin-top:0">${esc(c.life)}</p>
  <img src="${photo("people" + ((COUNTRIES.indexOf(c) % 4) + 1))}" alt="" style="border-radius:var(--r);box-shadow:var(--sh-2);aspect-ratio:4/3;object-fit:cover;width:100%" loading="lazy"></div>
  ${st.length ? `<div class="g3" style="margin-top:38px">${st.map(storyCard).join("")}</div>` : ""}`)}

${S("courses", "20", "Courses", `Courses in ${c.name}`, "A sample from the live course finder.", `
  ${cs.length ? cs.map(courseRow).join("") : `<p class="lede">Courses for this destination are added from the admin panel.</p>`}
  <p style="margin-top:20px"><a class="btn btn-navy" href="#find-a-course">Open the course finder ${ARROW}</a></p>`, true)}

${S("faqs", "21", "FAQ", `Questions about ${c.the}`, "", faqAcc(c.faqs))}

<section class="sec" id="next" style="background:linear-gradient(150deg,var(--navy-ink),var(--navy-black));color:#fff">
  <div class="wrap">
    <div class="split">
      <div>
        <p class="eyebrow light">Next step</p>
        <h2 class="h2">Talk to the counselor who files ${esc(c.name)} applications every week.</h2>
        <p class="lede light">Bring your transcripts and your IELTS result if you have one. Forty-five minutes, free, and you leave knowing what you can actually get.</p>
        ${ev.length ? `<p style="margin-top:24px"><span class="pill glass">Next event: ${esc(ev[0].title)} · ${dateLong(ev[0].date)}</span></p>` : ""}
        ${ps.length ? `<p style="margin-top:14px"><a class="btn btn-glass" href="#post-${ps[0].slug}">Read: ${esc(ps[0].title)} ${ARROW}</a></p>` : ""}
      </div>
      <div style="background:#fff;border-radius:var(--r);padding:32px;box-shadow:var(--sh-3)">
        <h3 class="h3" style="margin-bottom:18px;color:var(--ink)">Book your free session</h3>
        ${leadForm("Book my session")}
      </div>
    </div>
  </div>
</section>`;
};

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

const courseRow = c => `
<a class="crow reveal" href="#course-${c.slug}">
  <div class="top">
    <div><h3>${esc(c.name)}</h3><div class="uni">${esc(c.university)} · ${esc(c.city)}</div></div>
    <div class="fee">${money(c.tuition, c.cur)}<small>per year</small></div>
  </div>
  <div class="meta">
    <span class="pill">${esc(c.level)}</span>
    <span class="pill grey">${esc(c.subject)}</span>
    <span class="pill grey">${c.months} months</span>
    <span class="pill grey">${esc(c.intakes.join(" · "))}</span>
    <span class="pill grey">${esc(c.english)}</span>
    ${c.scholarship ? `<span class="pill orange">Scholarship available</span>` : ""}
  </div>
</a>`;

/* ── 3. Europe hub — the 14-section template ─────────────────────────── */
const vEurope = () => {
  const eu = COUNTRIES.filter(c => c.region === "europe");
  const S = (id, n, eyebrow, title, lede, body, bg) => `
<section class="sec" id="${id}"${bg ? ' style="background:var(--grey)"' : ""}>
  <div class="wrap">${sectionHead(eyebrow, title, lede, n)}${body}</div></section>`;
  const JUMP = [["eu-intro","Overview"],["eu-why","Why Europe"],["eu-countries","The seven"],["eu-fees","Tuition"],
    ["eu-living","Living costs"],["eu-schengen","Schengen"],["eu-scholarships","Scholarships"],["eu-intakes","Intakes"],
    ["eu-language","Language"],["eu-visa","Visa routes"],["eu-work","Work rights"],["eu-after","After study"],
    ["eu-faq","FAQ"],["eu-next","Next step"]];

  return pageHero({
    eyebrow: "Regional guide", title: "Study in Europe", flag: "🇪🇺",
    lede: "Seven destinations, one application season, and tuition that ranges from nothing at all to a fraction of what the UK charges. This page compares them so you can shortlist before you commit.",
    img: "office3", crumbs: [{ label: "Study Abroad", href: "#study-abroad" }, { label: "Study in Europe" }],
    stats: [["7","Destinations"],["€0","Tuition in Germany"],["€400","Living, from, per month"],["Schengen","Travel access"]]
  }) + `
<div class="jump"><div class="wrap"><ul>${JUMP.map(([id, l]) => `<li><a href="#${id}" data-jump>${esc(l)}</a></li>`).join("")}</ul></div></div>

${S("eu-intro", "01", "Overview", "One region, seven very different answers", "", `
  <div class="split">
    <div><p class="lede" style="margin-top:0">Europe is not one decision. Germany charges no tuition but asks you to fund a blocked account in full. Finland charges tuition and then gives most of it back as a scholarship. Romania and Lithuania are simply cheap. The Netherlands teaches more degrees in English than anywhere else. Norway pays the highest wages and costs the most to live in.</p>
    <p class="lede">The right answer depends on how much cash you can show up front, how much you need to earn while studying, and whether you want to stay afterwards.</p></div>
    <img src="${photo("vision")}" alt="" style="border-radius:var(--r);box-shadow:var(--sh-2);aspect-ratio:4/3;object-fit:cover;width:100%" loading="lazy">
  </div>`)}

${S("eu-why", "02", "Why Europe", "What the region gives a Bangladeshi student", "", `
  <div class="g3">
    <article class="card reveal"><span class="n">01</span><h3>The lowest total cost anywhere</h3><p>A year in Romania or Lithuania can cost less than a single semester in Australia, with the same European degree framework behind it.</p></article>
    <article class="card reveal"><span class="n">02</span><h3>Degrees that move</h3><p>Every destination here sits inside the European Higher Education Area, so credits and qualifications are recognised across the member states.</p></article>
    <article class="card reveal"><span class="n">03</span><h3>Post-study stay in most of them</h3><p>Germany gives 18 months, Finland two years, the Netherlands a full orientation year. Each is a real window to find work.</p></article>
  </div>`, true)}

${S("eu-countries", "03", "The seven", "Compare them side by side", "", `
  <div class="g3">${eu.map((c, i) => destCard(c, i + 9)).join("")}</div>
  <div style="overflow:auto;margin-top:34px"><table class="tbl reveal">
    <tr><th style="width:18%">Destination</th><th style="background:none;color:var(--ink);font-family:var(--display)">Headline facts</th></tr>
    ${eu.map(c => `<tr><th><a href="#${c.slug}" style="text-decoration:none">${c.flag} ${esc(c.name)}</a></th>
      <td>${(c.hub || []).map(h => `<span class="pill grey" style="margin:0 6px 6px 0">${esc(h)}</span>`).join("")}</td></tr>`).join("")}
  </table></div>`)}

${S("eu-fees", "04", "Tuition", "What each destination charges", "", `
  <table class="tbl reveal">
    <tr><th style="width:22%">Destination</th><th style="background:none;color:var(--ink);font-family:var(--display)">Bachelor</th><th style="background:none;color:var(--ink);font-family:var(--display)">Master's</th></tr>
    ${eu.map(c => {
      const b = c.costs.find(r => /Bachelor|Public|university/i.test(r[0])) || c.costs[0];
      const m = c.costs.find(r => /Master/i.test(r[0])) || c.costs[c.costs.length - 1];
      return `<tr><th>${c.flag} ${esc(c.name)}</th><td>${esc(b[1])}</td><td>${esc(m[1])}</td></tr>`;
    }).join("")}
  </table>
  <p class="cap">Every figure is a planning guide and carries a verification flag until the counseling team confirms it against the institution.</p>`, true)}

${S("eu-living", "05", "Living costs", "The number that decides your visa", "", `
  <table class="tbl reveal">${eu.map(c => `<tr><th>${c.flag} ${esc(c.name)}</th><td>${esc(c.living.value)}<span class="src">Source: ${esc(c.living.source || "official")}, ${esc(c.living.year || "")} · <b>verify before launch</b></span></td></tr>`).join("")}</table>`)}

${S("eu-schengen", "06", "Schengen", "Travel, and what the permit actually allows", "", `
  <div class="g2">
    <article class="card tint reveal"><h3>What you can do</h3><p>A residence permit from any Schengen member lets you make short visits to the others without a separate visa. Students use it for conferences, internships and, honestly, for travel.</p></article>
    <article class="card reveal"><h3>What it does not do</h3><p>It is not a work permit for another country, and it is not permission to study elsewhere. Work rights stop at the border of the country that issued your permit.</p></article>
  </div>`, true)}

${S("eu-scholarships", "07", "Scholarships", "The funding that changes the decision", "", `
  <div class="g3">
    <article class="card reveal"><h3>Stipendium Hungaricum</h3><p class="pill orange" style="margin-bottom:11px">Hungary · all levels</p><p>Full tuition, a monthly stipend, accommodation contribution and insurance. Bangladesh is a partner country. Closes mid-January.</p></article>
    <article class="card reveal"><h3>Finnish tuition scholarships</h3><p class="pill orange" style="margin-bottom:11px">Finland · bachelor's and master's</p><p>Most admitted non-EU students receive 50 to 100 percent of tuition, decided with admission rather than a separate application.</p></article>
    <article class="card reveal"><h3>DAAD</h3><p class="pill orange" style="margin-bottom:11px">Germany · master's and PhD</p><p>A monthly stipend, travel and insurance for applicants who usually have work experience behind them.</p></article>
    <article class="card reveal"><h3>Holland Scholarship</h3><p class="pill orange" style="margin-bottom:11px">Netherlands · first year</p><p>A one-off award of roughly EUR 5,000 for first-year students. Deadlines fall early, often February.</p></article>
    <article class="card reveal"><h3>Romanian Government Scholarships</h3><p class="pill orange" style="margin-bottom:11px">Romania · non-EU applicants</p><p>Tuition, accommodation and a monthly allowance through the Ministry of Foreign Affairs. Closes around March.</p></article>
    <article class="card reveal"><h3>Erasmus+ joint master's</h3><p class="pill orange" style="margin-bottom:11px">Region-wide</p><p>Fully funded joint degrees spanning several European universities, with their own application cycle.</p></article>
  </div>`)}

${S("eu-intakes", "08", "Intakes", "Deadlines you cannot move", "Europe's deadlines are earlier and stricter than Australia's or the UK's. This is where most students lose a year.", `
  <ul class="mini reveal">${eu.map(c => `<li><b>${c.flag} ${esc(c.name)}</b><span>${esc(c.intakes.map(i => i[0] + ": " + i[1] + " — " + i[2]).join(" · "))}</span></li>`).join("")}</ul>`, true)}

${S("eu-language", "09", "Language", "English-taught, and when the local language matters", "", `
  <div class="g2">
    <article class="card tint reveal"><h3>For the degree</h3><p>Every destination on this page offers English-taught programs, and the Netherlands and Finland offer them at scale. Typical requirement: IELTS 5.5 to 6.5 depending on the level.</p></article>
    <article class="card reveal"><h3>For work and life</h3><p>German, Dutch, Finnish or Norwegian decides whether you get a part-time job and whether you can stay afterwards. Start learning in your first semester, not your last.</p></article>
  </div>`)}

${S("eu-visa", "10", "Visa routes", "How each process is structured", "", `
  <ul class="mini reveal">${eu.map(c => `<li><b>${c.flag} ${esc(c.name)}</b><span>${esc(c.visaName)} · ${esc(c.processing.value)}</span></li>`).join("")}</ul>`, true)}

${S("eu-work", "11", "Work rights", "Hours you may work during term", "", `
  <table class="tbl reveal">${eu.map(c => `<tr><th>${c.flag} ${esc(c.name)}</th><td>${esc(c.ptWork.value)}</td></tr>`).join("")}</table>`)}

${S("eu-after", "12", "After study", "How long you may stay to find work", "", `
  <table class="tbl reveal">${eu.map(c => `<tr><th>${c.flag} ${esc(c.name)}</th><td>${esc(c.psWork.value)}</td></tr>`).join("")}</table>`, true)}

${S("eu-faq", "13", "FAQ", "Questions about studying in Europe", "", faqAcc([
    ["Which European country is cheapest overall?", "Romania and Lithuania have the lowest combined tuition and living costs. Germany charges no tuition at public universities but requires a fully funded blocked account before the visa."],
    ["Can I study in Europe without IELTS?", "Several universities in Lithuania, Hungary and Romania accept a Medium of Instruction letter or their own online test. Germany, the Netherlands, Finland and Norway usually want a test score."],
    ["Do I need to speak the local language?", "Not for an English-taught degree. For part-time work, internships and staying after graduation, it matters a great deal."],
    ["Can I move between European countries after graduating?", "Your residence permit allows short Schengen visits, not work elsewhere. Moving for work means a new permit in that country, which is easier with an EU degree but is still a separate application."],
    ["When should I start?", "For an autumn start, begin in the previous October or November. Romania's Letter of Acceptance alone takes six to twelve weeks, and Finland's application round closes in January."]
  ]))}

<section class="sec" id="eu-next" style="background:linear-gradient(150deg,var(--navy-ink),var(--navy-black));color:#fff">
  <div class="wrap"><div class="split">
    <div><p class="eyebrow light">Next step</p>
      <h2 class="h2">Shortlist two, not seven.</h2>
      <p class="lede light">Tell us your budget, your results and whether you need to work while studying. We will tell you which two of these seven are realistic, and which are not.</p>
    </div>
    <div style="background:#fff;border-radius:var(--r);padding:32px;box-shadow:var(--sh-3)">
      <h3 class="h3" style="margin-bottom:18px;color:var(--ink)">Free Europe counseling</h3>${leadForm("Book my session")}
    </div>
  </div></div>
</section>`;
};

/* ── 4. Course finder ────────────────────────────────────────────────── */
const vFinder = () => pageHero({
  eyebrow: "Course finder", title: "Search every course we place students into",
  lede: "Filter by destination, level, subject and budget. Each course carries the entry requirement, the English requirement and whether a scholarship is attached.",
  img: "team", crumbs: [{ label: "Find a Course" }], acts: false,
  stats: [[COURSES.length + "", "Courses"], [COUNTRIES.length + "", "Destinations"], [SUBJECTS.length + "", "Subjects"], [COURSES.filter(c => c.scholarship).length + "", "With scholarships"]]
}) + `
<section class="sec">
  <div class="wrap">
    <div class="finder">
      <aside class="filters">
        <h4>Search</h4>
        <input type="search" id="f-q" placeholder="Course or university" aria-label="Search courses">
        <h4>Destination</h4>
        <select id="f-country" aria-label="Destination"><option value="">All destinations</option>
          ${COUNTRIES.map(c => `<option value="${c.slug}">${c.flag} ${esc(c.name)}</option>`).join("")}</select>
        <h4>Level</h4>
        <div>${LEVELS.map(l => `<label><input type="checkbox" name="level" value="${esc(l)}">${esc(l)}</label>`).join("")}</div>
        <h4>Subject</h4>
        <div class="fscroll">${SUBJECTS.map(s => `<label><input type="checkbox" name="subject" value="${esc(s)}">${esc(s)}</label>`).join("")}</div>
        <h4>Scholarship</h4>
        <label><input type="checkbox" id="f-schol">Scholarship available only</label>
        <h4>Sort</h4>
        <select id="f-sort" aria-label="Sort"><option value="rel">Most relevant</option><option value="fee">Tuition, low to high</option><option value="dur">Duration, short to long</option><option value="az">Course name A–Z</option></select>
        <p style="margin-top:18px"><button class="btn btn-ghost" type="button" id="f-reset" style="width:100%">Clear filters</button></p>
      </aside>
      <div>
        <div class="fbar">
          <p class="fcount" id="f-count">Loading…</p>
          <a class="btn btn-primary" href="#free-assessment">Free eligibility assessment ${ARROW}</a>
        </div>
        <div id="f-results"></div>
      </div>
    </div>
  </div>
</section>`;

const wireFinder = () => {
  const q = document.getElementById("f-q"); if (!q) return;
  const out = document.getElementById("f-results"), count = document.getElementById("f-count");
  const run = () => {
    const term = q.value.trim().toLowerCase();
    const country = document.getElementById("f-country").value;
    const lv = [...document.querySelectorAll('input[name=level]:checked')].map(i => i.value);
    const sb = [...document.querySelectorAll('input[name=subject]:checked')].map(i => i.value);
    const sch = document.getElementById("f-schol").checked;
    const sort = document.getElementById("f-sort").value;
    let r = COURSES.filter(c =>
      (!term || (c.name + " " + c.university + " " + c.city).toLowerCase().includes(term)) &&
      (!country || c.country === country) && (!lv.length || lv.includes(c.level)) &&
      (!sb.length || sb.includes(c.subject)) && (!sch || c.scholarship));
    if (sort === "fee") r = [...r].sort((a, b) => a.tuition - b.tuition);
    if (sort === "dur") r = [...r].sort((a, b) => a.months - b.months);
    if (sort === "az") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    count.innerHTML = `<b>${r.length}</b> course${r.length === 1 ? "" : "s"} match`;
    out.innerHTML = r.length ? r.map(courseRow).join("")
      : `<div class="card" style="text-align:center;padding:56px"><h3>Nothing matches those filters</h3><p>Try widening the level or subject, or book a session and we will look for you.</p><p style="margin-top:18px"><a class="btn btn-primary" href="#book-counseling">Book free counseling ${ARROW}</a></p></div>`;
    revealAll(out);
  };
  document.querySelector(".finder").addEventListener("input", run);
  document.getElementById("f-reset").addEventListener("click", () => {
    q.value = ""; document.getElementById("f-country").value = ""; document.getElementById("f-sort").value = "rel";
    document.querySelectorAll(".filters input[type=checkbox]").forEach(i => i.checked = false); run();
  });
  run();
};

/* ── 5. Course detail ────────────────────────────────────────────────── */
const vCourse = slug => {
  const c = COURSES.find(x => x.slug === slug); if (!c) return v404();
  const country = byId(COUNTRIES, c.country);
  const similar = COURSES.filter(x => x.subject === c.subject && x.slug !== c.slug).slice(0, 3);
  return pageHero({
    slim: true, eyebrow: `${country.flag} ${country.name}`, title: c.name,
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
    <div class="toc"><h4>Apply for this course</h4>${leadForm("Start my application", "We reply within one working day. No fee for counseling or admission support.")}</div>
    <a class="card tint" href="#${country.slug}"><h3>${country.flag} Study in ${esc(country.name)}</h3><p>${esc(country.blurb)}</p><span class="go">Full destination guide ${CARET}</span></a>
  </div>
</div></div></section>`;
};

/* ── 6. Services ─────────────────────────────────────────────────────── */
const vServices = () => pageHero({
  eyebrow: "What we do", title: "Everything from the first session to the airport",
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
  eyebrow: "Funding", title: "Scholarships we track, and who actually wins them",
  lede: "Partial fee waivers are common and most students qualify for one. Fully funded awards are rare and competitive. Here is the honest split.",
  img: "goal", crumbs: [{ label: "Scholarships" }],
  stats: [[flagshipScholarships.length + "", "Flagship awards"],["50–100%","Typical Finnish waiver"],["Jan","Hungary deadline"],["Free","Application support"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Flagship awards", "The ones worth planning your year around", "", "01")}
  <div class="g3">${flagshipScholarships.map(s => {
    const c = byId(COUNTRIES, s.countrySlug);
    return `<article class="card reveal">
      ${c ? `<p class="pill orange" style="margin-bottom:11px">${c.flag} ${esc(c.name)}</p>` : ""}
      <h3>${esc(s.name)}</h3><p style="margin-bottom:10px"><b>${esc(s.who)}</b></p><p>${esc(s.body)}</p>
      ${c ? `<a class="go" href="#${c.slug}">More on ${esc(c.name)} ${CARET}</a>` : ""}</article>`;
  }).join("")}</div>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("By destination", "Every scholarship on the destination guides", "", "02")}
  <ul class="mini reveal">${COUNTRIES.map(c => `<li><b>${c.flag} <a href="#${c.slug}" style="text-decoration:none">${esc(c.name)}</a></b><span>${esc(c.scholarships.map(s => s[0]).join(" · "))}</span></li>`).join("")}</ul>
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
  eyebrow: "Events", title: "Spot assessments, education fairs and webinars",
  lede: "Bring your transcripts to a spot assessment and leave with an on-the-spot decision. Every event is free.",
  img: "extra1", crumbs: [{ label: "Events" }], acts: false,
  stats: [[upcomingEvents.length + "", "Upcoming"],["Free","Entry"],["4","Cities"],["On the spot","Assessments"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Upcoming", "What is coming up", "", "01")}
  <div class="g2">${upcomingEvents.map(e => eventCard(e)).join("")}</div>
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
    <p style="margin-top:14px">${cs.map(c => `<a class="pill" href="#${c.slug}" style="margin-right:7px;text-decoration:none">${c.flag} ${esc(c.name)}</a>`).join("")}</p>
    <a class="go" href="#book-counseling">Reserve a place ${CARET}</a>
  </article>`;
};

/* ── 9. Success stories ──────────────────────────────────────────────── */
const vStories = () => pageHero({
  eyebrow: "Success stories", title: "Students who are already there",
  lede: "Every story on this page is published with the student's written consent and paraphrased where they asked us to. No invented names, no stock quotes.",
  img: "people3", crumbs: [{ label: "Success Stories" }],
  stats: [["3,100","Visa successes"],["7","Destinations"],["2014","Since"],["100%","Consent on file"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Their words", "What they said afterwards", "", "01")}
  <div class="g3">${successStories.map(storyCard).join("")}</div>
  <div class="note reveal" style="margin-top:36px"><b>Why these read carefully</b><p>Testimonials on an education site are a consumer-protection matter, not a marketing one. We publish only what a student has agreed to in writing, we mark paraphrased quotes as paraphrased, and we never attach a photo to a quote without that student's consent.</p></div>
</div></section>
${ctaBand("Want your story here one day?", "It starts with a free session and an honest look at your results.")}`;

/* ── 10. Media & press ───────────────────────────────────────────────── */
const vMedia = () => pageHero({
  eyebrow: "Media", title: "Maximus in media and press",
  lede: "Television, newspaper and online coverage, plus our own announcements.",
  img: "office4", crumbs: [{ label: "Media & Press" }], acts: false,
  stats: [[mediaItems.length + "", "Coverage items"],[pressReleases.length + "", "Press releases"],["TV · Print","Formats"],["Dhaka","Based in"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Coverage", "Where we have appeared", "", "01")}
  <div class="g3">${mediaItems.map(m => `<article class="card reveal">
    <p class="pill grey" style="margin-bottom:11px">${esc(m.type)} · ${dateLong(m.date)}</p>
    <h3>${esc(m.headline)}</h3><p style="margin:8px 0 10px"><b>${esc(m.outlet)}</b></p><p>${esc(m.summary)}</p>
    ${m.placeholder ? `<span class="src"><b>Placeholder — replace with the real item before launch</b></span>` : ""}
  </article>`).join("")}</div>
</div></section>
<section class="sec" style="background:var(--grey)"><div class="wrap">
  ${sectionHead("Press releases", "Our own announcements", "", "02")}
  <ul class="mini reveal">${pressReleases.map(p => `<li><b>${esc(p.title)}</b><span>${dateLong(p.date)} — ${esc(p.summary)}</span></li>`).join("")}</ul>
</div></section>
<section class="sec"><div class="wrap">
  <div class="note reveal"><b>Media enquiries</b><p>For interviews, data on Bangladeshi student mobility, or comment on a visa policy change, contact the head office in Banani and ask for the communications desk.</p></div>
</div></section>`;

/* ── 11. About ───────────────────────────────────────────────────────── */
const vAbout = () => pageHero({
  eyebrow: "About us", title: "Serving students since 2014",
  lede: "Maximus Education & Migration places Bangladeshi students into universities across seven destinations, with a registered migration agent on Australian matters and accreditations that can be checked.",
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
${ctaBand("Come and meet us", "Four offices, open Saturday to Thursday. Walk in or book a slot.")}`;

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
    slim: true, eyebrow: p.kind + (c ? ` · ${c.flag} ${c.name}` : ""), title: p.title, lede: p.excerpt,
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
    ${c ? `<a class="card tint" href="#${c.slug}"><h3>${c.flag} Study in ${esc(c.name)}</h3><p>${esc(c.blurb)}</p><span class="go">Destination guide ${CARET}</span></a>` : ""}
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
  eyebrow: "Book counseling", title: "Forty-five minutes that saves you a year",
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
    <h3 class="h3" style="margin-bottom:18px">Book your free session</h3>${leadForm("Book my session")}
  </div>
</div></div></section>`;

const vAssessment = () => pageHero({
  eyebrow: "Free assessment", title: "Find out what you qualify for, before you apply",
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
  eyebrow: "Contact", title: "Talk to us", lede: "Four offices across Bangladesh, open Saturday to Thursday.",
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

const officeMini = o => `
<a class="card reveal" href="#office-${o.slug}">
  <h3>${esc(o.area)}</h3>
  <p>${esc(o.address)}<br>${esc(o.city)} ${esc(o.postcode)}</p>
  <p style="margin-top:10px"><b>${esc(o.phone)}</b><br>${esc(o.email)}</p>
  <p class="cap" style="margin-top:10px">${esc(o.hours)}</p>
  ${o.placeholder ? `<span class="src"><b>Placeholder details — replace before launch</b></span>` : ""}
  <span class="go">Office page ${CARET}</span>
</a>`;

/* ── 15. Offices ─────────────────────────────────────────────────────── */
const vOffices = () => pageHero({
  eyebrow: "Our offices", title: "Four offices, one standard",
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
  return pageHero({
    slim: true, eyebrow: "Office", title: o.name, lede: o.intro, img: "office" + ((offices.indexOf(o) % 4) + 1),
    crumbs: [{ label: "Offices", href: "#offices" }, { label: o.area }], acts: false,
    stats: [[o.area, "Branch"], [o.city, "City"], ["Sat–Thu", "Open"], ["Free", "Counseling"]]
  }) + `
<section class="sec"><div class="wrap"><div class="split">
  <div>
    ${sectionHead("Visit", "Address and hours", "", "01")}
    <table class="tbl reveal">
      <tr><th>Address</th><td>${esc(o.address)}, ${esc(o.city)} ${esc(o.postcode)}</td></tr>
      <tr><th>Phone</th><td><a href="tel:${esc(o.phone.replace(/\s/g, ""))}">${esc(o.phone)}</a></td></tr>
      <tr><th>Email</th><td><a href="mailto:${esc(o.email)}">${esc(o.email)}</a></td></tr>
      <tr><th>Opening hours</th><td>${esc(o.hours)}</td></tr>
    </table>
    ${o.placeholder ? `<p class="cap"><b>These details are placeholders.</b> Replace the address, phone, email and team before launch, and link this page to its own Google Business Profile.</p>` : ""}
    <h3 class="h3" style="margin:38px 0 14px">Counselors at this office</h3>
    <div class="card reveal">${o.team.map(t => `<div class="person"><span class="av">${initials(t.name)}</span>
      <span><b>${esc(t.name)}</b><span>${esc(t.role)} · ${esc(t.countries)}</span></span></div>`).join("")}</div>
    <h3 class="h3" style="margin:38px 0 14px">Why students come here</h3>
    <ul class="ticks reveal">${o.strengths.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
    <h3 class="h3" style="margin:38px 0 14px">Questions about this office</h3>
    ${faqAcc(o.faqs)}
  </div>
  <div class="aside">
    <div class="toc"><h4>Book at ${esc(o.area)}</h4>${leadForm("Book at this office")}</div>
  </div>
</div></div></section>`;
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
<section class="sec" style="background:linear-gradient(150deg,var(--navy-ink),var(--navy-black));color:#fff">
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
  stats: [["126","Static routes"],["301","Legacy redirects"],["9","Schema types"],["90+","Lighthouse target"]]
}) + `
<section class="sec"><div class="wrap">
  ${sectionHead("Indexing", "robots.txt, sitemap and llms.txt", "Three files that tell crawlers and answer engines what the site is.", "01")}
  <div class="g2">
    <div><h3 class="h3" style="margin-bottom:12px">/robots.txt</h3><pre class="spec"><span class="c"># every crawler, nothing blocked but the lead endpoint</span>
<span class="k">User-agent:</span> *
<span class="k">Allow:</span> /
<span class="k">Disallow:</span> /api/

<span class="k">Sitemap:</span> https://maximuseducation.com.au/sitemap.xml</pre></div>
    <div><h3 class="h3" style="margin-bottom:12px">/llms.txt</h3><pre class="spec"><span class="c"># a plain-language map for answer engines</span>
<span class="k"># Maximus Education &amp; Migration</span>
Study abroad consultancy in Bangladesh, serving
students since 2014.

<span class="k">## Destinations</span>
${COUNTRIES.slice(0, 4).map(c => `- Study in ${c.name}: /${c.slug}/`).join("\n")}
  <span class="c">… ${COUNTRIES.length - 4} more</span></pre></div>
  </div>
  <h3 class="h3" style="margin:34px 0 12px">/sitemap.xml</h3>
  <ul class="mini reveal">
    <li><b>Home and hubs</b><span>/ · /study-abroad/ · /study-in-europe/ · /find-a-course/</span></li>
    <li><b>Destination guides</b><span>${COUNTRIES.length} pages, one per destination, priority 0.9</span></li>
    <li><b>Course detail</b><span>${COURSES.length} pages generated from the course catalogue</span></li>
    <li><b>Offices</b><span>${offices.length} pages, each linked to its own Google Business Profile</span></li>
    <li><b>Editorial</b><span>Blog index and ${posts.length} articles, events, scholarships, success stories, media</span></li>
    <li><b>Company and legal</b><span>About, services, contact, book counseling, free assessment, privacy, terms</span></li>
  </ul>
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
  revealAll(dyn);
  if (route === "find-a-course") wireFinder();
  wireJump();
  window.scrollTo({ top: 0, behavior: "auto" });
  dispatchEvent(new Event("scroll"));   // let the header return to its transparent state over the hero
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
render();
