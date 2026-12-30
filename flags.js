/* Country flags drawn as SVG.
   Emoji flags fall back to bare letter pairs ("CA", "KR") on Windows and on
   several Android builds, so every flag on this site is drawn instead. Same
   pixels in every browser, about 4KB in total, and no network request. */

const UNION = (id) => `
  <clipPath id="uj${id}"><rect width="60" height="40"/></clipPath>
  <g clip-path="url(#uj${id})">
    <rect width="60" height="40" fill="#012169"/>
    <path d="M0 0 60 40M60 0 0 40" stroke="#fff" stroke-width="8"/>
    <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" stroke-width="4"/>
    <path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/>
    <path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="7.5"/>
  </g>`;

/* A five-pointed star, pointing up, centred on (cx,cy). */
const star = (cx, cy, r, fill = "#fff") => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.382 : r;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    d += (i ? "L" : "M") + (cx + rad * Math.cos(a)).toFixed(2) + " " + (cy + rad * Math.sin(a)).toFixed(2);
  }
  return `<path d="${d}Z" fill="${fill}"/>`;
};

const bars = (cols, vertical) => cols.map((c, i) =>
  vertical ? `<rect x="${i * 20}" width="20" height="40" fill="${c}"/>`
           : `<rect y="${i * 40 / cols.length}" width="60" height="${40 / cols.length}" fill="${c}"/>`
).join("");

/* Nordic cross: offset to the hoist, as on every Nordic flag. */
const nordic = (bg, cross, outline) => `
  <rect width="60" height="40" fill="${bg}"/>
  ${outline ? `<path d="M22 0V40M0 20H60" stroke="${outline}" stroke-width="14"/>` : ""}
  <path d="M22 0V40M0 20H60" stroke="${cross}" stroke-width="${outline ? 8 : 10}"/>`;

const euStars = () => {
  let s = "";
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI / 6) * i - Math.PI / 2;
    s += star(30 + 12.5 * Math.cos(a), 20 + 12.5 * Math.sin(a), 2.6, "#FFCC00");
  }
  return s;
};

const FLAGS = {
  CA: `<rect width="60" height="40" fill="#fff"/>
       <rect width="15" height="40" fill="#D52B1E"/><rect x="45" width="15" height="40" fill="#D52B1E"/>
       <path fill="#D52B1E" transform="translate(30 20) scale(.30) translate(-50 -52)"
         d="M50 6 57 30 71 26 67 44 90 38 83 51 98 59 62 66 67 82 54 76 56 99 50 93 44 99 46 76 33 82 38 66 2 59 17 51 10 38 33 44 29 26 43 30Z"/>`,

  KR: `<rect width="60" height="40" fill="#fff"/>
       <g transform="rotate(-33 30 20)">
         <path d="M30 11a9 9 0 0 1 0 18 4.5 4.5 0 0 1 0-9 4.5 4.5 0 0 0 0-9z" fill="#CD2E3A"/>
         <path d="M30 11a9 9 0 0 0 0 18 4.5 4.5 0 0 0 0-9 4.5 4.5 0 0 1 0-9z" fill="#0047A0"/>
       </g>
       <g fill="#000">
         <rect x="7" y="7.5" width="9" height="1.4"/><rect x="7" y="10" width="9" height="1.4"/><rect x="7" y="12.5" width="9" height="1.4"/>
         <rect x="44" y="26" width="9" height="1.4"/><rect x="44" y="28.5" width="9" height="1.4"/><rect x="44" y="31" width="9" height="1.4"/>
         <rect x="44" y="7.5" width="9" height="1.4"/><rect x="44" y="10" width="3.8" height="1.4"/><rect x="49.2" y="10" width="3.8" height="1.4"/><rect x="44" y="12.5" width="9" height="1.4"/>
         <rect x="7" y="26" width="3.8" height="1.4"/><rect x="12.2" y="26" width="3.8" height="1.4"/>
         <rect x="7" y="28.5" width="9" height="1.4"/>
         <rect x="7" y="31" width="3.8" height="1.4"/><rect x="12.2" y="31" width="3.8" height="1.4"/>
       </g>`,

  GB: UNION("gb"),

  AU: `<rect width="60" height="40" fill="#012169"/>
       <g transform="scale(.5)">${UNION("au")}</g>
       ${star(15, 31, 4.6)}${star(44, 9, 2.4)}${star(50, 18, 2.9)}${star(46, 29, 2.6)}${star(39, 24, 2.2)}${star(47.5, 23, 1.4)}`,

  NZ: `<rect width="60" height="40" fill="#012169"/>
       <g transform="scale(.5)">${UNION("nz")}</g>
       ${/* Gamma, Delta, Beta, Alpha — each red star on a white one, as on the flag */ ""}
       ${star(43.2, 10.4, 3.4)}${star(43.2, 10.4, 2.4, "#C8102E")}
       ${star(37.6, 19.0, 3.0)}${star(37.6, 19.0, 2.1, "#C8102E")}
       ${star(48.8, 21.0, 3.0)}${star(48.8, 21.0, 2.1, "#C8102E")}
       ${star(43.2, 30.0, 3.8)}${star(43.2, 30.0, 2.7, "#C8102E")}`,

  MY: (() => {
    let s = `<rect width="60" height="40" fill="#fff"/>`;
    for (let i = 0; i < 7; i++) s += `<rect y="${i * 40 / 7}" width="60" height="${40 / 14}" fill="#CC0001"/>`;
    s += `<rect width="34" height="${40 / 14 * 8}" fill="#010066"/>
          <circle cx="13" cy="11" r="6.2" fill="#FFCC00"/>
          <circle cx="15.6" cy="10.2" r="5.4" fill="#010066"/>
          ${star(24, 12, 4.4, "#FFCC00")}`;
    return s;
  })(),

  DE: bars(["#000", "#DD0000", "#FFCE00"]),
  NL: bars(["#AE1C28", "#fff", "#21468B"]),
  HU: bars(["#CE2939", "#fff", "#477050"]),
  LT: bars(["#FDB913", "#006A44", "#C1272D"]),
  RO: bars(["#002B7F", "#FCD116", "#CE1126"], true),
  FI: nordic("#fff", "#003580"),
  NO: nordic("#BA0C2F", "#00205B", "#fff"),
  EU: `<rect width="60" height="40" fill="#003399"/>${euStars()}`,

  /* Home, and the other places visitors most often arrive from */
  BD: `<rect width="60" height="40" fill="#006A4E"/><circle cx="26" cy="20" r="11" fill="#F42A41"/>`,
  IN: `${bars(["#FF9933", "#fff", "#138808"])}
       <circle cx="30" cy="20" r="5" fill="none" stroke="#000080" stroke-width="1.1"/>
       <g stroke="#000080" stroke-width=".55">${
         Array.from({length: 24}, (_, i) => {
           const a = i * Math.PI / 12;
           return `<line x1="${(30 + 1 * Math.cos(a)).toFixed(2)}" y1="${(20 + 1 * Math.sin(a)).toFixed(2)}" x2="${(30 + 4.6 * Math.cos(a)).toFixed(2)}" y2="${(20 + 4.6 * Math.sin(a)).toFixed(2)}"/>`;
         }).join("")}</g>`,
  PK: `<rect width="60" height="40" fill="#01411C"/><rect width="15" height="40" fill="#fff"/>
       <circle cx="36" cy="19" r="8" fill="#fff"/><circle cx="39.4" cy="17.6" r="7" fill="#01411C"/>
       ${star(43, 13.5, 3.6)}`,
  AE: `<rect width="60" height="40" fill="#fff"/><rect y="0" width="60" height="13.33" fill="#00732F"/>
       <rect y="26.67" width="60" height="13.33" fill="#000"/><rect width="15" height="40" fill="#FF0000"/>`,
  SG: `<rect width="60" height="40" fill="#fff"/><rect width="60" height="20" fill="#ED2939"/>
       <circle cx="15" cy="10" r="6.4" fill="#fff"/><circle cx="17.8" cy="10" r="5.6" fill="#ED2939"/>
       ${star(22.6, 6.2, 1.9)}${star(25.8, 8.6, 1.9)}${star(24.6, 12.4, 1.9)}${star(20.6, 12.4, 1.9)}${star(19.4, 8.6, 1.9)}`,
  US: (() => {
    let s = `<rect width="60" height="40" fill="#fff"/>`;
    for (let i = 0; i < 7; i++) s += `<rect y="${i * 40 / 6.5}" width="60" height="${40 / 13}" fill="#B22234"/>`;
    s += `<rect width="24" height="${40 / 13 * 7}" fill="#3C3B6E"/>`;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++)
      s += star(2.6 + c * 3.9 + (r % 2 ? 1.95 : 0), 2.4 + r * 4.0, 1.25);
    return s;
  })(),
};

/* The data files hold emoji flags; turn one into its ISO code. */
export const isoFromEmoji = (e) =>
  [...String(e)].map((ch) => String.fromCharCode(ch.codePointAt(0) - 127397)).join("");

/* The Union Jack flags carry a clipPath, and the same flag is drawn several
   times on a page — in the nav, the mobile sheet, a card, a table. Duplicate
   ids mean every copy resolves url(#...) to the FIRST one in the document, so
   a flag ends up clipped against an unrelated SVG and renders blank. Each
   rendered flag therefore gets its own id namespace. */
let uid = 0;
const localiseIds = art => {
  if (!art.includes('id="')) return art;
  const n = "-" + (++uid).toString(36);
  return art
    .replace(/id="([A-Za-z0-9_-]+)"/g, (_, id) => `id="${id}${n}"`)
    .replace(/url\(#([A-Za-z0-9_-]+)\)/g, (_, id) => `url(#${id}${n})`)
    .replace(/href="#([A-Za-z0-9_-]+)"/g, (_, id) => `href="#${id}${n}"`);
};

/**
 * Render a flag. Pass the emoji the data already holds, or an ISO code.
 * A country with no flag drawn renders nothing rather than a bare code.
 */
export const flag = (input, cls = "flag-svg") => {
  const code = /^[A-Z]{2}$/.test(input) ? input : isoFromEmoji(input);
  const art = FLAGS[code];
  if (!art) return "";
  return `<svg class="${cls}" viewBox="0 0 60 40" role="img" aria-hidden="true" focusable="false">${localiseIds(art)}</svg>`;
};

export const FLAG_CODES = Object.keys(FLAGS);
