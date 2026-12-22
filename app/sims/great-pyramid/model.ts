// Workforce model for the Ask Pixie "How Many People Built the Great Pyramid?" video.
// Mirrors research/pyramid/workforce_model.py in the video project.

export const HEIGHT = 146.6, BASE = 230.33;      // metres, original size
export const BLOCKS = 2.3e6, DAYS = 300;         // block count; working days a year (Smil)
export const GRADE = 0.08, QUARRY = 500;         // ramp rise per metre; metres from quarry to pyramid
export const SPACING = 25;                       // metres between teams on one ramp
const EMPTY = 1.2, HANDLE_S = 15 * 60;           // m/s walking back; seconds to hitch, unload and turn
const SET_MIN = 15, SET_CREW = 20;               // minutes and people to place one block
const CUT_M3_HOUR = 0.029;                       // m3 cut per person-hour, between Smil (0.025) and Lehner (0.033)
const LITRES = 10;                               // litres of water per person per day (8-12 for heavy work in heat)
export const HERODOTUS = 100_000;

export type Params = { years: number; hours: number; speed: number; ramps: number; team: number; support: number };
export const DEFAULTS: Params = { years: 20, hours: 10, speed: 0.3, ramps: 1, team: 20, support: 2.7 };

/** Height of the pyramid once a fraction f of the stone is in place. */
export const heightAt = (f: number) => HEIGHT * (1 - Math.cbrt(1 - Math.min(1, Math.max(0, f))));

export const blocksPerHour = (p: Params) => BLOCKS / (p.years * DAYS * p.hours);

/** People pulling at any moment when the top is h metres up. */
export function haulersAt(p: Params, h: number) {
  const d = QUARRY + h / GRADE;
  const trip = d / p.speed + d / EMPTY + HANDLE_S;
  return (blocksPerHour(p) * trip / 3600) * p.team;
}

export function run(p: Params) {
  const perHour = blocksPerHour(p), perDay = perHour * p.hours;
  let sum = 0;
  const n = 400;
  for (let i = 0; i < n; i++) sum += haulersAt(p, heightAt((i + 0.5) / n));
  const hauling = sum / n;                                             // average over the whole build
  const placing = Math.ceil(perHour * SET_MIN / 60) * SET_CREW;
  const stoneM3 = perDay * (BASE * BASE * HEIGHT / 3) / BLOCKS;
  const quarrying = stoneM3 / (CUT_M3_HOUR * p.hours);
  const builders = hauling + placing + quarrying;
  const support = builders * p.support;
  const total = builders + support;
  const rampPerHour = p.speed / SPACING * 3600;                        // sledges one ramp can carry
  const capacity = rampPerHour * p.ramps;
  const jam = capacity < perHour;
  return {
    perHour, perDay, minutes: 60 / perHour, hauling, placing, quarrying, support, total,
    oneIn: Math.max(1, Math.round(total / hauling)), waterT: total * LITRES / 1000,
    rampPerHour, capacity, jam, rampsNeeded: Math.ceil(perHour / rampPerHour - 1e-9),
    realYears: jam ? p.years * perHour / capacity : p.years,
  };
}
