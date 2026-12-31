/* Where is this visitor?
   Worked out from the browser's own time zone, with its locale as a fallback.
   No permission prompt, no network request, and nothing leaves the device — an
   IP lookup would mean sending the visitor's address to a third party for the
   sake of a greeting, which is not a fair trade. */

const TZ: Record<string, string> = {
  "Asia/Dhaka": "BD",
  "America/Toronto": "CA", "America/Vancouver": "CA", "America/Edmonton": "CA",
  "America/Winnipeg": "CA", "America/Halifax": "CA", "America/Montreal": "CA",
  "America/St_Johns": "CA", "America/Regina": "CA",
  "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Brisbane": "AU",
  "Australia/Perth": "AU", "Australia/Adelaide": "AU", "Australia/Hobart": "AU",
  "Australia/Darwin": "AU", "Australia/Canberra": "AU",
  "Pacific/Auckland": "NZ", "Europe/London": "GB", "Asia/Seoul": "KR",
  "Asia/Kuala_Lumpur": "MY", "Asia/Kuching": "MY",
  "Europe/Berlin": "DE", "Europe/Amsterdam": "NL", "Europe/Helsinki": "FI",
  "Europe/Oslo": "NO", "Europe/Vilnius": "LT", "Europe/Budapest": "HU",
  "Europe/Bucharest": "RO",
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Karachi": "PK",
  "Asia/Kathmandu": "NP", "Asia/Colombo": "LK",
  "Asia/Dubai": "AE", "Asia/Qatar": "QA", "Asia/Riyadh": "SA", "Asia/Kuwait": "KW",
  "Asia/Singapore": "SG",
  "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US",
  "America/Los_Angeles": "US",
};

/** Destinations we publish a guide for: [name, route, article]. The article is
 *  why it reads "the UK guide" but "browsing from Canada". */
export const DEST: Record<string, [string, string, string]> = {
  CA: ["Canada", "/study-in-canada", ""],
  KR: ["South Korea", "/study-in-south-korea", ""],
  AU: ["Australia", "/study-in-australia", ""],
  MY: ["Malaysia", "/study-in-malaysia", ""],
  NZ: ["New Zealand", "/study-in-new-zealand", ""],
  GB: ["UK", "/study-in-uk", "the "],
  DE: ["Germany", "/study-in-germany", ""],
  NL: ["Netherlands", "/study-in-netherlands", "the "],
  FI: ["Finland", "/study-in-finland", ""],
  NO: ["Norway", "/study-in-norway", ""],
  LT: ["Lithuania", "/study-in-lithuania", ""],
  HU: ["Hungary", "/study-in-hungary", ""],
  RO: ["Romania", "/study-in-romania", ""],
};

const NAME: Record<string, string> = {
  BD: "Bangladesh", IN: "India", PK: "Pakistan", NP: "Nepal", LK: "Sri Lanka",
  AE: "the UAE", QA: "Qatar", SA: "Saudi Arabia", KW: "Kuwait",
  SG: "Singapore", US: "the United States",
};

export function visitorCountry(): string | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ[tz]) return TZ[tz];
  } catch {}
  try {
    const l = navigator.language || "";
    const r = new Intl.Locale(l).region;
    if (r) return r.toUpperCase();
    const m = l.match(/[-_]([A-Za-z]{2})$/);
    if (m) return m[1].toUpperCase();
  } catch {}
  return null;
}

/** Prose name, article included: "the UK", "Brazil". Falls back to the
 *  browser's own country list so an unmapped code still reads as a place. */
export function countryName(cc: string | null): string | null {
  if (!cc) return null;
  if (DEST[cc]) return DEST[cc][2] + DEST[cc][0];
  if (NAME[cc]) return NAME[cc];
  try {
    const n = new Intl.DisplayNames(["en"], { type: "region" }).of(cc);
    if (n && n !== cc) return n;
  } catch {}
  return null;
}
