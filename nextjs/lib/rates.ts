/**
 * Indicative exchange rates, for showing a visitor a cost in the currency
 * they actually think in.
 *
 * These are a planning aid, never a quote. Every figure rendered from them is
 * labelled as approximate and dated, and the real number is settled with a
 * counselor. Update RATES_AS_OF and the table together.
 */
export const RATES_AS_OF = "2026-12-31";

/** Units of the currency per 1 US dollar. */
const PER_USD: Record<string, number> = {
  USD: 1, AUD: 1.52, CAD: 1.38, GBP: 0.79, EUR: 0.92, NZD: 1.66,
  BDT: 121, LKR: 303, CNY: 7.1, MYR: 4.45, THB: 34.2, KRW: 1380,
  SGD: 1.34, AED: 3.67, INR: 84.5, PKR: 278, NOK: 11.1, HUF: 372,
  RON: 4.57, PLN: 3.95, BRL: 5.8, ZAR: 18.1, NPR: 135, PHP: 58.5,
  IDR: 15900, VND: 25400, JPY: 152, SAR: 3.75, QAR: 3.64, KWD: 0.31,
  TRY: 34.5, CHF: 0.88, SEK: 10.9, DKK: 6.9,
};

/** The currency a visitor in each country is likely to think in. */
export const CURRENCY_BY_COUNTRY: Record<string, string> = {
  AU: "AUD", BD: "BDT", LK: "LKR", CN: "CNY", MY: "MYR", TH: "THB",
  CA: "CAD", GB: "GBP", NZ: "NZD", KR: "KRW", SG: "SGD", AE: "AED",
  IN: "INR", PK: "PKR", US: "USD", NO: "NOK", HU: "HUF", RO: "RON",
  DE: "EUR", NL: "EUR", FI: "EUR", LT: "EUR", IE: "EUR", FR: "EUR",
  ES: "EUR", IT: "EUR", PT: "EUR", GR: "EUR", AT: "EUR", BE: "EUR",
  BR: "BRL", ZA: "ZAR", NP: "NPR", PH: "PHP", ID: "IDR", VN: "VND",
  JP: "JPY", SA: "SAR", QA: "QAR", KW: "KWD", TR: "TRY", CH: "CHF",
  SE: "SEK", DK: "DKK", PL: "PLN",
};

export function convert(amount: number, from: string, to: string): number | null {
  const a = PER_USD[from.toUpperCase()];
  const b = PER_USD[to.toUpperCase()];
  if (!a || !b) return null;
  return (amount / a) * b;
}

/** Rounded the way a person would say it: 12,400 → "12,000", 1,240,000 → "12.4 lakh". */
export function roughly(n: number, code: string): string {
  const c = code.toUpperCase();
  if (c === "BDT") {
    if (n >= 1e7) return `${(n / 1e7).toFixed(1).replace(/\.0$/, "")} crore BDT`;
    if (n >= 1e5) return `${(n / 1e5).toFixed(1).replace(/\.0$/, "")} lakh BDT`;
  }
  if (["LKR", "KRW", "HUF", "IDR", "VND", "NPR"].includes(c)) {
    if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}m ${c}`;
  }
  const step = n >= 100000 ? 10000 : n >= 10000 ? 1000 : n >= 1000 ? 100 : 10;
  const r = Math.round(n / step) * step;
  return `${r.toLocaleString("en-US")} ${c}`;
}

/** Pulls the first number out of "CAD 20,000 – 38,000 per year". */
export function firstAmount(text: string): number | null {
  const m = text.replace(/,/g, "").match(/(\d[\d.]*)/);
  if (!m) return null;
  const n = parseFloat(m[1]);
  return Number.isFinite(n) && n >= 100 ? n : null;
}
