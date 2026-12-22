// Figures behind the Ask Pixie "How Big Is the Biggest AI Computer?" video.
// Mirrors the comment above demo 16-ai-computer in scripts/build_demos.py in the video project.

// The building: Anthropic-Amazon New Carlisle, Indiana (Epoch AI, Nov 2026), and Epoch's early-2028 projection
export const SITE_MW = 1037, SITE_2028_MW = 1925;
export const SITE_COST = 39.3e9, SITE_2028_COST = 72.9e9;
export const HOME_KWH_MONTH = 865;                               // average US home, EIA 2024
export const HOME_KW = HOME_KWH_MONTH * 12 / (365.25 * 24);      // about 1.18 kW
const PEOPLE_PER_HOME = 2.5;

// Questions: OpenAI's own measurements (Dec 2026)
export const QUESTION = {
  typical: { wh: 0.33, ml: 0.91 },                               // median
  average: { wh: 2.9, ml: 11 },                                  // mean
} as const;
export type Kind = keyof typeof QUESTION;
export const DAILY = 2.5e9;                                      // ChatGPT messages a day (OpenAI, Jul 2025)
export const DAILY_WH = DAILY * QUESTION.average.wh;
export const TV_W = 80, PHONE_WH = 16.2, KETTLE_WH = 103;
const POOL_L = 2.5e6;

// Reading: Qwen 3's 36 trillion tokens at about 0.75 words each
export const WORDS = 27e12, WORDS_PER_SHEET = 500, SHEET_M = 0.1e-3;
export const SHEETS = WORDS / WORDS_PER_SHEET;
const WPM = 250, YEAR_S = 365.25 * 86400;

// $1 bills
export const BILL_M = 0.0043 * 0.0254;                           // 0.0043 in, about 0.109 mm, as in the video
const BILL_KG = 0.001;

export const ISS_M = 400e3;

export function power(mw: number) {
  const homes = mw * 1000 / HOME_KW;
  return { homes, people: homes * PEOPLE_PER_HOME, dayOfChatHours: DAILY_WH / (mw * 1e6) };
}

export function ask(n: number, kind: Kind) {
  const q = QUESTION[kind], wh = n * q.wh, litres = n * q.ml / 1000;
  return { wh, tvSeconds: wh / TV_W * 3600, kettles: wh / KETTLE_WH, litres, pools: litres / POOL_L, siteHours: wh / (SITE_MW * 1e6) };
}

export function print(sheets: number) {
  const words = sheets * WORDS_PER_SHEET;
  return { words, metres: sheets * SHEET_M, share: words / WORDS, readSeconds: words / WPM * 60 };
}

export function pay(dollars: number) {
  return { metres: dollars * BILL_M, tonnes: dollars * BILL_KG / 1000, seconds: dollars, years: dollars / YEAR_S };
}

export { YEAR_S };
