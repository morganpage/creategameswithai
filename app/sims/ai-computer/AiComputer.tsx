"use client";

import { useEffect, useRef, useState } from "react";
import {
  DAILY, HOME_KW, ISS_M, KETTLE_WH, PHONE_WH, SHEETS, SITE_2028_COST, SITE_2028_MW, SITE_COST, SITE_MW, YEAR_S,
  type Kind, ask, pay, power, print,
} from "./model";

type Mode = "power" | "ask" | "print" | "pay";
type Mark = { at: number; name: string; said?: string; icon?: "house" | "tower" | "spire" | "peak" | "line" };

const nf = (v: number, d = 0) => v.toLocaleString("en-US", { maximumFractionDigits: d });
const sig = (v: number, n = 3) => (v === 0 ? 0 : Number(v.toPrecision(n)));
/** 54 billion, 8.3 million, 960,000 */
function words(v: number, n = 3) {
  const s = sig(v, n);
  for (const [k, name] of [[1e12, "trillion"], [1e9, "billion"], [1e6, "million"]] as const) if (s >= k) return `${nf(s / k, 2)} ${name}`;
  return nf(s);
}
const dist = (m: number) => {
  const s = sig(m);
  return s >= 1000 ? `${nf(s / 1000, 2)} km` : s >= 1 ? `${nf(s, 1)} m` : s >= 0.01 ? `${nf(s * 100, 1)} cm` : `${nf(s * 1000, 1)} mm`;
};
const energy = (wh: number) => {
  const s = sig(wh);
  return s >= 1e9 ? `${nf(s / 1e9, 2)} GWh` : s >= 1e6 ? `${nf(s / 1e6, 2)} MWh` : s >= 1e3 ? `${nf(s / 1e3, 2)} kWh` : `${nf(s, 2)} Wh`;
};
function time(s: number) {
  const pick = (v: number, unit: string) => { const t = nf(sig(v), v < 10 ? 1 : 0); return `${t} ${unit}${t === "1" ? "" : "s"}`; };
  if (s < 90) return pick(s, "second");
  if (s < 5400) return pick(s / 60, "minute");
  if (s < 172800) return pick(s / 3600, "hour");
  if (s < YEAR_S) return pick(s / 86400, "day");
  return `${nf(s / YEAR_S >= 2000 ? sig(s / YEAR_S) : s / YEAR_S, s / YEAR_S < 10 ? 1 : 0)} years`;
}
const water = (l: number) => (l < 1 ? `${nf(sig(l * 1000, 2), 2)} ml` : l < 1e6 ? `${nf(sig(l))} litres` : `${words(l)} litres`);
const homesText = (h: number) => nf(h >= 1e5 ? Math.round(h / 5000) * 5000 : sig(h, 2));

const HEIGHTS: Mark[] = [
  { at: 10, name: "House", said: "a house", icon: "house" },
  { at: 96, name: "Big Ben", icon: "tower" },
  { at: 828, name: "Burj Khalifa", said: "the Burj Khalifa", icon: "spire" },
  { at: 8849, name: "Mount Everest", icon: "peak" },
  { at: 100e3, name: "Edge of space", said: "the edge of space", icon: "line" },
  { at: ISS_M, name: "Space Station", said: "the Space Station", icon: "line" },
];
const HOME_DAY = HOME_KW * 24000;
const ENERGIES: Mark[] = [
  { at: PHONE_WH, name: "Charge a phone" },
  { at: KETTLE_WH, name: "Boil 1 litre" },
  { at: HOME_DAY, name: "A home, 1 day" },
  { at: HOME_DAY * 1000, name: "1,000 homes, 1 day" },
  { at: SITE_MW * 1e6, name: "The building, 1 hour" },
  { at: SITE_MW * 24e6, name: "The building, 1 day" },
];

type Preset = { name: string; v: number; kind?: Kind };
const MODES: Record<Mode, { tab: string; slider: string; min: number; max: number; log: boolean; start: number; presets: Preset[] }> = {
  power: {
    tab: "Power it", slider: "Power the computers draw", min: 1, max: SITE_2028_MW, log: false, start: SITE_MW,
    presets: [{ name: "The biggest today", v: SITE_MW }, { name: "Same site by 2028", v: SITE_2028_MW }],
  },
  ask: {
    tab: "Ask it", slider: "Questions asked", min: 1, max: DAILY, log: true, start: 1,
    presets: [{ name: "One question", v: 1, kind: "typical" }, { name: "300 questions", v: 300, kind: "typical" }, { name: "A day of ChatGPT", v: DAILY, kind: "average" }],
  },
  print: {
    tab: "Print it", slider: "Sheets of paper", min: 1, max: SHEETS, log: true, start: SHEETS,
    presets: [{ name: "A house", v: 1e5 }, { name: "Big Ben", v: 960e3 }, { name: "Burj Khalifa", v: 8.3e6 }, { name: "Space", v: 1e9 }, { name: "Space Station", v: 4e9 }, { name: "Everything it read", v: SHEETS }],
  },
  pay: {
    tab: "Pay for it", slider: "Paid in $1 bills", min: 1, max: SITE_2028_COST, log: true, start: SITE_COST,
    presets: [{ name: "Big Ben", v: 9e5 }, { name: "Space Station", v: 3.7e9 }, { name: "The site so far", v: SITE_COST }, { name: "Same site by 2028", v: SITE_2028_COST }],
  },
};
const ORDER: Mode[] = ["power", "ask", "print", "pay"];
const STARTS = Object.fromEntries(ORDER.map(m => [m, MODES[m].start])) as Record<Mode, number>;

const toPos = (m: Mode, v: number) => (MODES[m].log ? Math.log10(v) / Math.log10(MODES[m].max) : (v - 1) / (MODES[m].max - 1));
/** Slider position to value: round numbers on the log sliders, whole megawatts on the power one. */
function fromPos(m: Mode, t: number) {
  const { max, log } = MODES[m];
  if (t >= 1) return max;
  return log ? Math.min(max, Math.max(1, Math.round(sig(10 ** (t * Math.log10(max)), 2)))) : Math.round(1 + t * (max - 1));
}

const FOOT = 101 / 208, HOMES_PER_WINDOW = 1000;
const WINDOWS = Math.round(power(SITE_2028_MW).homes / HOMES_PER_WINDOW);
const SKYLINE = [0.7, 1.1, 0.85, 1.35, 0.95, 1.2, 0.75, 1.05, 1.3, 0.8, 1.15, 0.9, 1.25, 0.7];

export default function AiComputer() {
  const [mode, setMode] = useState<Mode>("power");
  const [values, setValues] = useState(STARTS);
  const [kind, setKind] = useState<Kind>("typical");
  const [copied, setCopied] = useState(false);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const live = useRef({ mode, values, kind });
  live.current = { mode, values, kind };
  const redraw = useRef<() => void>(() => {});
  const anim = useRef(0);

  const v = values[mode], cfg = MODES[mode];
  const stop = () => { cancelAnimationFrame(anim.current); anim.current = 0; };
  const set = (m: Mode, n: number) => { setValues(old => ({ ...old, [m]: n })); setCopied(false); };

  function glide(m: Mode, to: number, from = values[m]) {
    stop();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return set(m, to);
    const a = toPos(m, from), b = toPos(m, to), t0 = performance.now(), ms = 500 + 2500 * Math.abs(b - a);
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms)), e = t * t * (3 - 2 * t);
      set(m, t >= 1 ? to : fromPos(m, a + (b - a) * e));
      if (t < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  }

  useEffect(() => { redraw.current(); }, [mode, values, kind]);

  useEffect(() => {
    const cv = cvRef.current!, cx = cv.getContext("2d")!;
    let W = 0, H = 0, dpr = 1;
    const img = new Image();
    img.onload = () => draw();
    img.src = "/sims/money-stack/pixie.png";
    const font = (px: number, w = 800) => { cx.font = `${w} ${px}px system-ui, sans-serif`; };

    function pixie(x: number, foot: number, h: number) {
      if (!img.complete || !img.naturalWidth) return;
      const w = h * img.naturalWidth / img.naturalHeight;
      cx.drawImage(img, x - w * FOOT, foot - h + 2, w, h);
    }
    function sky(top: string, bottom: string, ground: number, stars: number) {
      const g = cx.createLinearGradient(0, 0, 0, ground);
      g.addColorStop(0, top); g.addColorStop(1, bottom);
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      cx.fillStyle = "rgba(255,255,255,.75)";
      for (let i = 0; i < stars; i++) {
        const a = Math.sin(i * 12.9898 + 1) * 43758.5453, b = Math.sin(i * 78.233 + 2) * 12543.853;
        cx.fillRect((a - Math.floor(a)) * W, (b - Math.floor(b)) * ground * 0.7, 1.6, 1.6);
      }
    }

    // The city: one window per 1,000 homes, lit from the left; the data centre stands in front
    function city(mw: number) {
      const dcH = 92, ground = H - 26, base = ground - dcH - 16;
      sky("#0b0f2e", "#3d4f95", ground, 60);
      const avail = base - 62;
      let cell = 16, cols = 0, k = 0;
      for (; cell > 4; cell -= 0.25) {
        cols = Math.floor((W - 20) / cell);
        let sum = 0;
        for (let c = 0; c < cols; c++) if (c % 6 !== 5) sum += SKYLINE[Math.floor(c / 6) % SKYLINE.length];
        k = WINDOWS / sum;
        if ((Math.ceil(k * 1.35) + 1) * cell <= avail) break;
      }
      const lit = Math.round(power(mw).homes / HOMES_PER_WINDOW), x0 = (W - cols * cell) / 2;
      let i = 0;
      for (let c = 0; c < cols; c++) {
        if (c % 6 === 5) continue;
        const rows = Math.ceil(k * SKYLINE[Math.floor(c / 6) % SKYLINE.length]), x = x0 + c * cell;
        cx.fillStyle = "#232a5c"; cx.fillRect(x - 1, base - rows * cell - 5, cell + 2, H);
        for (let r = 0; r < rows && i < WINDOWS; r++, i++) {
          cx.fillStyle = i < lit ? "#ffd35c" : "#3a4379";
          cx.fillRect(x + cell * 0.2, base - (r + 1) * cell + cell * 0.15, cell * 0.6, cell * 0.7);
        }
      }
      cx.fillStyle = "#2a6048"; cx.fillRect(0, ground - 12, W, H);
      const ph = 104, dx = ph * 0.75 + 14, dw = W - dx - 14, dy = ground - dcH;
      cx.fillStyle = "#1a1d33"; cx.fillRect(dx - 3, dy - 3, dw + 6, dcH + 3);
      cx.fillStyle = "#c5c9da"; cx.fillRect(dx, dy, dw, dcH);
      const n = Math.max(5, Math.floor(dw / 44)), sw = dw / n;
      for (let a = 0; a < n; a++) {
        cx.fillStyle = "#8b90a6"; cx.fillRect(dx + a * sw + sw * 0.25, dy - 12, sw * 0.5, 10);
        for (let b = 0; b < 3; b++) {
          cx.fillStyle = "#222a40"; cx.fillRect(dx + a * sw + sw * 0.15, dy + 7 + b * 28, sw * 0.7, 21);
          cx.fillStyle = (a + b) % 2 ? "#7be0ff" : "#8dff9a"; cx.fillRect(dx + a * sw + sw * 0.25, dy + 11 + b * 28, sw * 0.5, 4);
        }
      }
      pixie(12 + ph * 0.34, ground, ph);
      cx.fillStyle = "#fff"; cx.textAlign = "left"; cx.textBaseline = "top";
      font(15); cx.fillText(`${homesText(power(mw).homes)} homes lit`, 14, 13);
      font(12, 700); cx.fillText("1 window = 1,000 homes", 14, 34);
    }

    function silhouette(icon: Mark["icon"], x: number, ground: number, h: number) {
      cx.beginPath();
      if (icon === "house") {
        const w = h * 1.1; cx.moveTo(x - w / 2, ground); cx.lineTo(x - w / 2, ground - h * 0.6); cx.lineTo(x, ground - h); cx.lineTo(x + w / 2, ground - h * 0.6); cx.lineTo(x + w / 2, ground);
      } else if (icon === "tower") {
        const w = Math.max(3, h * 0.16); cx.rect(x - w / 2, ground - h * 0.8, w, h * 0.8);
        cx.moveTo(x - w * 0.6, ground - h * 0.8); cx.lineTo(x, ground - h); cx.lineTo(x + w * 0.6, ground - h * 0.8);
      } else if (icon === "spire") {
        const w = Math.max(4, h * 0.2); cx.moveTo(x - w / 2, ground); cx.lineTo(x - w * 0.3, ground - h * 0.45); cx.lineTo(x - w * 0.12, ground - h * 0.75); cx.lineTo(x, ground - h);
        cx.lineTo(x + w * 0.12, ground - h * 0.7); cx.lineTo(x + w * 0.3, ground - h * 0.4); cx.lineTo(x + w / 2, ground);
      } else {
        const w = h * 1.1; cx.moveTo(x - w / 2, ground); cx.lineTo(x - w * 0.2, ground - h * 0.6); cx.lineTo(x, ground - h); cx.lineTo(x + w * 0.22, ground - h * 0.55); cx.lineTo(x + w / 2, ground);
      }
      cx.fill();
    }

    // A stack drawn to a linear scale beside the landmarks it passes; the view zooms out as it grows
    function tower(m: Mode, value: number, marks: Mark[], label: string) {
      const ground = H - 44, ph = 92, head = ph + 52, usable = ground - head;
      const top = Math.max(value * 1.12, marks[0].at), s = usable / top;
      const high = m === "ask" ? 0 : Math.min(1, Math.max(0, Math.log10(Math.max(1, top) / 1000) / 2));
      const mix = (a: number[], b: number[]) => `rgb(${a.map((c, i) => Math.round(c + (b[i] - c) * high)).join(",")})`;
      if (m === "ask") sky("#17375e", "#4f86a8", ground, 0);
      else sky(mix([86, 168, 216], [9, 12, 38]), mix([190, 228, 240], [74, 120, 176]), ground, Math.round(high * 60));
      const light = m === "ask" || high > 0.2, ink = light ? "#fff" : "#1b2a3a";
      cx.fillStyle = "#3f8f5c"; cx.fillRect(0, ground, W, H - ground);

      const stackW = Math.min(92, W * 0.24), sx = W - stackW / 2 - Math.max(20, W * 0.06), right = sx - stackW / 2 - 8;
      cx.textBaseline = "bottom"; cx.textAlign = "left";
      // marks too small to see at this scale are dropped, so labels never pile up
      const seen = marks.filter(k => k.at * s > 9 && k.at <= top * 1.0001);
      let lastY = Infinity;
      seen.forEach((k, i) => {
        const h = k.at * s, y = ground - h;
        if (lastY - y < 18) return;
        lastY = y;
        const passed = value >= k.at * 0.99999;
        if (k.icon && k.icon !== "line") {
          cx.fillStyle = light ? "rgba(255,255,255,.35)" : "rgba(27,42,58,.35)";
          silhouette(k.icon, Math.min(right - 30, 34 + h * 0.55 + (i % 2) * 20), ground, h);
        }
        cx.strokeStyle = passed ? "#ffd35c" : light ? "rgba(255,255,255,.6)" : "rgba(27,42,58,.55)";
        cx.lineWidth = 2; cx.setLineDash([6, 5]);
        cx.beginPath(); cx.moveTo(10, y); cx.lineTo(right, y); cx.stroke(); cx.setLineDash([]);
        cx.fillStyle = ink; font(W < 420 ? 12 : 14);
        cx.fillText(`${k.name} · ${m === "ask" ? energy(k.at) : dist(k.at)}`, 12, y - 2);
      });

      const h = Math.max(2, value * s), y = ground - h, x = sx - stackW / 2;
      cx.fillStyle = m === "ask" ? "#ffb23e" : m === "print" ? "#fffdf6" : "#78b268"; cx.fillRect(x, y, stackW, h);
      cx.strokeStyle = m === "ask" ? "rgba(160,80,0,.3)" : m === "print" ? "rgba(90,100,120,.3)" : "rgba(30,80,30,.4)"; cx.lineWidth = 1;
      for (let k = ground - 6; k > y + 1; k -= 6) { cx.beginPath(); cx.moveTo(x, k); cx.lineTo(x + stackW, k); cx.stroke(); }
      cx.strokeStyle = "#1a1d33"; cx.lineWidth = 2; cx.strokeRect(x, y, stackW, h);
      pixie(sx, y, ph);
      cx.fillStyle = ink; cx.textBaseline = "top"; font(17); cx.fillText(label, 14, 13);
      font(12, 700); cx.fillText(m === "ask" ? "Height = electricity used" : "Stack height to scale", 14, 36);
      cx.fillStyle = "#fff"; cx.textBaseline = "middle"; font(12, 700);
      cx.fillText(m === "ask" ? "Your questions are the orange bar." : "Pixie and the stack's width are not to scale.", 12, ground + 22);
    }

    function draw() {
      if (!W) return;
      const { mode, values, kind } = live.current, v = values[mode];
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (mode === "power") city(v);
      else if (mode === "ask") { const wh = ask(v, kind).wh; tower(mode, wh, ENERGIES, energy(wh)); }
      else { const m = mode === "print" ? print(v).metres : pay(v).metres; tower(mode, m, HEIGHTS, `${dist(m)} tall`); }
    }
    redraw.current = draw;
    const ro = new ResizeObserver(() => {
      const b = cv.getBoundingClientRect(); dpr = window.devicePixelRatio || 1;
      W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr; draw();
    });
    ro.observe(cv);
    return () => { ro.disconnect(); cancelAnimationFrame(anim.current); };
  }, []);

  // What the panel says in each mode
  let label: string, big: string, stats: [string, string][], line: React.ReactNode, share: string, shown: string;
  if (mode === "power") {
    const r = power(v);
    shown = `${nf(v)} megawatt${v === 1 ? "" : "s"}`;
    label = "American homes using the same electricity"; big = homesText(r.homes);
    stats = [["People in those homes", words(r.people, 2)], ["Power", v >= 1000 ? `${nf(v / 1000, 1)} gigawatt${v < 1050 ? "" : "s"}` : `${nf(v)} megawatt${v === 1 ? "" : "s"}`], ["Electricity a day", energy(v * 24e6)]];
    line = <>All 2.5 billion ChatGPT messages in a day use about as much as this building does in <span>{time(r.dayOfChatHours * 3600)}</span>.</>;
    share = `An AI building drawing ${shown} uses as much electricity as ${big} American homes.`;
  } else if (mode === "ask") {
    const r = ask(v, kind);
    shown = v === 1 ? "1 question" : `${words(v)} questions`;
    label = `Electricity for ${shown}`; big = energy(r.wh);
    stats = [["80 W TV running for", time(r.tvSeconds)], ["Water", water(r.litres)],
      r.siteHours >= 0.1 ? ["The biggest building", time(r.siteHours * 3600)] : ["Litres boiled", r.kettles < 0.01 ? "under 0.01" : r.kettles < 10 ? nf(r.kettles, r.kettles < 0.1 ? 3 : 1) : words(r.kettles)]];
    line = r.pools >= 0.1 ? <>The water would fill about <span>{nf(r.pools, r.pools < 10 ? 1 : 0)} Olympic pools</span>, counting the power stations.</>
      : r.kettles < 0.95 ? <>Boiling 1 litre in a kettle uses as much as about <span>{kind === "typical" ? "300 typical" : "36 average"} questions</span>.</>
      : <>That would boil about <span>{r.kettles < 1.05 ? "1 litre" : `${words(r.kettles, 2)} litres`}</span> of water in a kettle.</>;
    share = `${shown[0].toUpperCase()}${shown.slice(1)} to an AI (${kind} size): ${big}, the same as an 80 W TV running for ${time(r.tvSeconds)}.`;
  } else if (mode === "print") {
    const r = print(v), pct = r.share * 100;
    shown = `${words(v)} sheet${v === 1 ? "" : "s"}`;
    label = "Height of the printed stack"; big = dist(r.metres);
    stats = [["Words", words(r.words)], ["Reading it non-stop", time(r.readSeconds)], ["Share of what it read", pct >= 0.01 ? `${nf(pct, pct < 10 ? 2 : 0)}%` : "under 0.01%"]];
    line = passed(r.metres);
    share = `Print ${words(r.words)} of the words an AI read and the stack is ${big} tall. Reading it non-stop would take ${time(r.readSeconds)}.`;
  } else {
    const r = pay(v);
    shown = `$${words(v)}`;
    label = "Height of the stack of $1 bills"; big = dist(r.metres);
    stats = [["Dollars", shown], ["Weight", r.tonnes >= 1 ? `${nf(sig(r.tonnes))} tonnes` : `${nf(sig(r.tonnes * 1000), 3)} kg`], ["At $1 a second", time(r.seconds)]];
    line = passed(r.metres);
    share = `${shown} in $1 bills is a stack ${big} tall. Earning $1 a second, it would take ${time(r.seconds)}.`;
  }

  function passed(m: number): React.ReactNode {
    if (m >= ISS_M * 1.5) return <>That&apos;s <span>{Math.floor(m / ISS_M)} times higher</span> than the Space Station.</>;
    const done = HEIGHTS.filter(k => m >= k.at * 0.99999).pop(), next = HEIGHTS.find(k => m < k.at * 0.99999);
    return <>{done ? <>You&apos;ve reached <span>{done.said ?? done.name}</span>. </> : null}{next ? <>Next: {next.said ?? next.name}, {dist(next.at)}.</> : null}</>;
  }

  async function copy() {
    try { await navigator.clipboard.writeText(`${share} https://creategameswithai.com/ai`); setCopied(true); } catch { setCopied(false); }
  }

  return (
    <div className="wrap sim">
      <style>{`
        .ms .scene.ai-scene{min-height:0;height:min(580px,calc(100vh - 32px));align-self:start;position:sticky;top:16px;background:#17375e}
        .ms .ai-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
        .ms .ai-tabs button{padding:0 4px}
        .ms .ai-ctl{display:flex;justify-content:space-between;gap:8px;align-items:baseline}
        .ms .ai-ctl b{color:var(--ink)}
        @media(max-width:820px){.ms .scene.ai-scene{position:relative;top:0;height:440px}}
        @media(max-width:480px){.ms .scene.ai-scene{height:400px}.ms .ai-tabs button{font-size:14px}}
      `}</style>
      <div className="panel">
        <div className="ai-tabs" role="group" aria-label="What to work out">
          {ORDER.map(m => (
            <button key={m} type="button" aria-pressed={m === mode} onClick={() => { stop(); setMode(m); setCopied(false); }}>{MODES[m].tab}</button>
          ))}
        </div>
        <div>
          <div className="lab">{label}</div>
          <div className="bal" id="ai-big">{big}</div>
        </div>
        <div className="stats" id="ai-stats">
          {stats.map(([a, b]) => <div key={a}><span className="lab">{a}</span><b>{b}</b></div>)}
        </div>
        <div className="next" id="ai-line">{line}</div>

        <div>
          <label className="lab ai-ctl" htmlFor="ai-slider">{cfg.slider}<b>{shown}</b></label>
          <input type="range" id="ai-slider" min={0} max={1} step={mode === "power" ? 1 / (SITE_2028_MW - 1) : 0.001} value={toPos(mode, v)} aria-valuetext={shown}
            onChange={e => { stop(); set(mode, fromPos(mode, +e.target.value)); }} />
        </div>
        {mode === "ask" && (
          <div className="row" role="group" aria-label="Size of question">
            <button type="button" aria-pressed={kind === "typical"} onClick={() => { setKind("typical"); setCopied(false); }}>Typical, 0.33 Wh</button>
            <button type="button" aria-pressed={kind === "average"} onClick={() => { setKind("average"); setCopied(false); }}>Average, 2.9 Wh</button>
          </div>
        )}
        <div>
          <div className="lab" id="ai-pre">{mode === "print" || mode === "pay" ? "Stack it as high as" : "Jump to"}</div>
          <div className="row" role="group" aria-labelledby="ai-pre" style={{ marginTop: 6 }}>
            {cfg.presets.map(p => (
              <button key={p.name} type="button" aria-pressed={v === p.v && (!p.kind || p.kind === kind)}
                onClick={() => { if (p.kind) setKind(p.kind); glide(mode, p.v); }}>{p.name}</button>
            ))}
          </div>
        </div>
        <div className="row">
          <button type="button" className="play" onClick={() => glide(mode, cfg.max, 1)}>Start from {mode === "power" ? "1 megawatt" : mode === "pay" ? "$1" : mode === "ask" ? "1 question" : "1 sheet"}</button>
          <button type="button" onClick={copy}>{copied ? "Copied" : "Copy this result"}</button>
        </div>
        <p className="note">
          {mode === "power" && "The average US home uses 865 kWh a month. This counts the computers' own power, about 1,037 megawatts at the biggest site today."}
          {mode === "ask" && "Big jobs like long research or pictures use far more, which pulls the average up. These are OpenAI's own figures and leave out training."}
          {mode === "print" && "500 words on a sheet, 0.1 mm thick. A token isn't quite a word, so treat the stack as a rough guide."}
          {mode === "pay" && "The cost is Epoch AI's estimate, usually right to within a factor of 1.6."}
        </p>
      </div>

      <div className="scene ai-scene" role="img" aria-label={mode === "power" ? `A city skyline with ${big} homes lit up behind an AI data centre, with Pixie the cat in front.` : `Pixie the cat on top of a stack drawn to scale: ${big}.`}>
        <canvas ref={cvRef} />
      </div>
    </div>
  );
}
