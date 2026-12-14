"use client";

import { useEffect, useRef } from "react";

// $1-per-second money stack simulator (companion to the Ask Pixie video).
// One bill = 0.109 mm thick, 1 g. Time runs on a log slider from 1 s to 1e16 s.
const BILL = 0.109e-3, KG = 0.001, YEAR = 365.25 * 86400, MOON = 384.4e6, SUN = 149.6e9, MAX_LOG = 16;
const MARKS: [number, string][] = [
  [1.7, "You"], [10, "3-storey house"], [96, "Elizabeth Tower (Big Ben)"], [330, "Eiffel Tower"],
  [828, "Burj Khalifa"], [8849, "Mount Everest"], [11000, "Airliners cruising"], [100e3, "Edge of space"],
  [400e3, "International Space Station"], [20.2e6, "GPS satellites"], [35.786e6, "Geostationary orbit"],
  [MOON, "The Moon"], [1.5e9, "James Webb Space Telescope"], [38e9, "Venus at its closest"],
  [54.6e9, "Mars at its closest"], [SUN, "The Sun"], [588e9, "Jupiter at its closest"],
  [1.2e12, "Saturn at its closest"], [5.9e12, "Pluto (average)"], [25.9e12, "Voyager 1 (one light-day away)"],
];
const RATES = [1, 10, 100, 1000];
const JUMPS: [string, (rate: number) => number][] = [
  ["Million", r => 1e6 / r], ["Billion", r => 1e9 / r], ["Trillion", r => 1e12 / r],
  ["80-year life", () => 80 * YEAR], ["The Moon", r => MOON / BILL / r],
  ["The Sun", r => SUN / BILL / r],
];
const PIXIE_FOOT_X = 101 / 208; // Pixie's body centre in pixie.png, as a fraction of its width

const nf = (v: number, d = 0) => v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
function money(v: number) {
  if (v < 1e6) return "$" + nf(Math.floor(v));
  for (const [n, w] of [[1e18, "quintillion"], [1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"]] as const)
    if (v >= n) { const x = v / n; return "$" + nf(x, x < 10 ? 2 : x < 100 ? 1 : 0) + " " + w; }
  return "$" + nf(v);
}
function len(m: number) {
  if (m < 0.01) return nf(m * 1000, 1) + " mm";
  if (m < 1) return nf(m * 100, 1) + " cm";
  if (m < 1000) return nf(m, 1) + " m";
  if (m < 1e9) return nf(m / 1000, m < 1e5 ? 1 : 0) + " km";
  const km = m / 1000;
  if (km < 1e9) return nf(km / 1e6, km < 1e7 ? 1 : 0) + " million km";
  return km < 1e12 ? nf(km / 1e9, km < 1e10 ? 1 : 0) + " billion km" : nf(km / 1e12, 1) + " trillion km";
}
function mass(kg: number) {
  if (kg < 1) return nf(kg * 1000) + " g";
  if (kg < 1000) return nf(kg, 1) + " kg";
  const t = kg / 1000;
  if (t < 1e6) return nf(t, t < 10 ? 1 : 0) + " tonnes";
  for (const [n, w] of [[1e12, "trillion"], [1e9, "billion"], [1e6, "million"]] as const)
    if (t >= n) { const x = t / n; return nf(x, x < 100 ? 1 : 0) + " " + w + " tonnes"; }
  return "";
}
function dur(s: number) {
  if (s < 60) return nf(s, s < 10 ? 1 : 0) + " s";
  if (s < 3600) return nf(s / 60, 1) + " min";
  if (s < 86400) return nf(s / 3600, 1) + " h";
  if (s < YEAR) return Math.floor(s / 86400) + " days " + Math.floor((s % 86400) / 3600) + " h";
  const y = s / YEAR;
  if (y < 100) { const yi = Math.floor(y); return yi + " yr " + Math.floor((y - yi) * 12) + " mo"; }
  return y < 1e6 ? nf(y) + " years" : nf(y / 1e6, y < 1e7 ? 1 : 0) + " million years";
}
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;

export default function MoneyStack() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => el.querySelector(s) as T;
    const bal = q("#ms-bal"), tm = q("#ms-tm"), ht = q("#ms-ht"), wt = q("#ms-wt"), next = q("#ms-next");
    const slider = q<HTMLInputElement>("#ms-t"), rateIn = q<HTMLInputElement>("#ms-rate"), play = q<HTMLButtonElement>("#ms-play");
    const cv = q<HTMLCanvasElement>("#ms-cv"), cx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const ac = new AbortController(), on = { signal: ac.signal };

    let rate = 1, logT = 6, playing = false, last = 0, raf = 0, W = 0, H = 0, dpr = 1;
    const img = new Image();
    img.onload = () => draw();
    img.src = "/sims/money-stack/pixie.png";

    function draw() {
      if (!W) return;
      const h = 10 ** logT * rate * BILL;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const view = Math.max(h * 1.6, 2.6);
      const alt = Math.min(1, Math.max(0, (Math.log10(view) - 3.5) / 2)); // sky darkens toward space
      const g = cx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgb(mix([118, 196, 236], [8, 12, 30], alt)));
      g.addColorStop(1, rgb(mix([196, 232, 248], [26, 40, 80], alt)));
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      if (alt > 0.3) {
        cx.fillStyle = `rgba(255,255,255,${(alt - 0.3) * 1.2})`;
        for (let i = 0; i < 70; i++) cx.fillRect((i * 97.3) % W, (i * 53.7) % (H * 0.8), 1.6, 1.6);
      }
      const ground = H - 34, topY = 18, sx = W * (W < 500 ? 0.22 : 0.3), sw = Math.min(70, W * 0.13);
      const y = (m: number) => ground - (m / view) * (ground - topY);
      const dark = alt > 0.45;
      cx.font = "700 13px system-ui, sans-serif"; cx.textBaseline = "bottom";
      let lastY = -Infinity;
      for (let i = MARKS.length - 1; i >= 0; i--) {   // top down, skipping labels that would collide
        const [m, name] = MARKS[i]; if (m > view) continue;
        const yy = y(m);
        if ((lastY !== -Infinity && yy - lastY < 20) || ground - yy < 8) continue;
        lastY = yy;
        cx.strokeStyle = dark ? "rgba(255,255,255,.45)" : "rgba(20,40,60,.45)"; cx.setLineDash([6, 6]); cx.lineWidth = 1.5;
        cx.beginPath(); cx.moveTo(sx + sw / 2 + 8, yy); cx.lineTo(W - 10, yy); cx.stroke(); cx.setLineDash([]);
        cx.fillStyle = dark ? "#fff" : "#13283a";
        // narrow screens: drop "(…)" asides, then shrink the font, so labels never run off the canvas
        const room = W - (sx + sw / 2 + 14) - 6;
        let label = `${name} · ${len(m)}`;
        if (cx.measureText(label).width > room) label = `${name.replace(/\s*\(.*\)/, "")} · ${len(m)}`;
        for (let fs = 13; fs > 10 && cx.measureText(label).width > room; fs--) cx.font = `700 ${fs - 1}px system-ui, sans-serif`;
        cx.fillText(label, sx + sw / 2 + 14, yy - 3);
        cx.font = "700 13px system-ui, sans-serif";
      }
      cx.fillStyle = "#6fae5a"; cx.fillRect(0, ground, W, H - ground);
      cx.fillStyle = "#4f8c3f"; cx.fillRect(0, ground, W, 4);
      const sy = y(h), shh = ground - sy;
      if (shh > 0.5) {
        cx.fillStyle = "#78b268"; cx.fillRect(sx - sw / 2, sy, sw, shh);
        cx.strokeStyle = "#2f5e33"; cx.lineWidth = 2; cx.strokeRect(sx - sw / 2, sy, sw, shh);
        cx.strokeStyle = "rgba(47,94,51,.45)"; cx.lineWidth = 1;
        for (let k = sy + 7; k < ground - 2; k += 7) { cx.beginPath(); cx.moveTo(sx - sw / 2 + 2, k); cx.lineTo(sx + sw / 2 - 2, k); cx.stroke(); }
      }
      if (img.complete && img.naturalWidth) {
        const ph = Math.min(120, H * 0.26), pw = ph * img.naturalWidth / img.naturalHeight;
        const bob = playing && !reduce.matches ? Math.abs(Math.sin(performance.now() / 180)) * 4 : 0;
        cx.drawImage(img, sx - pw * PIXIE_FOOT_X, sy - ph - bob + 2, pw, ph);
      }
    }

    function update() {
      const secs = 10 ** logT, v = secs * rate, h = v * BILL;
      bal.textContent = money(v); tm.textContent = dur(secs); ht.textContent = len(h); wt.textContent = mass(v * KG);
      const nx = MARKS.find(m => m[0] > h * 1.001);
      next.replaceChildren();
      if (nx) {
        const s = document.createElement("span"); s.textContent = dur((nx[0] / BILL - v) / rate);
        next.append(`Next up: ${nx[1]} (${len(nx[0])}), in `, s);
      } else next.textContent = "Pixie has overtaken Voyager 1, the farthest spacecraft ever launched.";
      slider.value = String(logT);
      slider.setAttribute("aria-valuetext", dur(secs));
      el.querySelectorAll<HTMLButtonElement>("[data-r]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.r! === rate)));
      draw();
    }
    const setT = (s: number) => { logT = Math.min(MAX_LOG, Math.max(0, Math.log10(Math.max(1, s)))); update(); };
    const stop = () => { playing = false; cancelAnimationFrame(raf); play.textContent = logT >= MAX_LOG ? "Done" : "Play"; };
    function tick(now: number) {
      if (!playing) return;
      logT += Math.min(0.1, (now - last) / 1000) * 0.55; last = now;
      if (logT >= MAX_LOG) { logT = MAX_LOG; stop(); }
      update();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function size() {
      dpr = window.devicePixelRatio || 1; const r = cv.getBoundingClientRect();
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; draw();
    }

    play.addEventListener("click", () => {
      if (playing) return stop();
      if (logT >= MAX_LOG) logT = 0;
      playing = true; play.textContent = "Pause"; last = performance.now(); raf = requestAnimationFrame(tick);
    }, on);
    q("#ms-reset").addEventListener("click", () => { stop(); logT = 0; play.textContent = "Play"; update(); }, on);
    slider.addEventListener("input", () => { logT = +slider.value; update(); }, on);
    q("#ms-rates").addEventListener("click", e => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-r]"); if (!b) return;
      rate = +b.dataset.r!; rateIn.value = String(rate); update();
    }, on);
    rateIn.addEventListener("input", () => { const r = +rateIn.value; if (r > 0) { rate = r; update(); } }, on);
    q("#ms-jumps").addEventListener("click", e => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-j]"); if (!b) return;
      stop(); play.textContent = "Play"; setT(JUMPS[+b.dataset.j!][1](rate));
    }, on);

    const ro = new ResizeObserver(size); ro.observe(cv);
    setT(1e6);
    return () => { ac.abort(); ro.disconnect(); cancelAnimationFrame(raf); playing = false; };
  }, []);

  return (
    <div ref={root} className="wrap sim">
      <div className="panel">
        <div>
          <div className="lab">Your balance</div>
          <div className="bal" id="ms-bal">$1.00 million</div>
        </div>
        <div className="stats">
          <div><span className="lab">Time earning</span><b id="ms-tm">11 days 13 h</b></div>
          <div><span className="lab">Stack height</span><b id="ms-ht">109.0 m</b></div>
          <div><span className="lab">Weight</span><b id="ms-wt">1.0 tonnes</b></div>
        </div>
        <div className="next" id="ms-next" aria-live="polite">Next up: Eiffel Tower (330.0 m)</div>

        <div>
          <label className="lab" htmlFor="ms-t">Time</label>
          <input type="range" id="ms-t" min="0" max={MAX_LOG} step="0.001" defaultValue="6" />
          <div className="row">
            <button id="ms-play" className="play" type="button">Play</button>
            <button id="ms-reset" type="button">Reset</button>
          </div>
        </div>

        <div>
          <div className="lab" id="ms-rate-lab">Earning rate</div>
          <div className="row" role="group" aria-labelledby="ms-rate-lab" id="ms-rates">
            {RATES.map(r => <button key={r} type="button" data-r={r} aria-pressed={r === 1}>${nf(r)}/s</button>)}
          </div>
          <div className="row" style={{ marginTop: 8 }}>
            <label className="lab" htmlFor="ms-rate">Custom $ per second</label>
            <input className="num" id="ms-rate" type="number" min="0.01" step="any" defaultValue="1" inputMode="decimal" />
          </div>
        </div>

        <div>
          <div className="lab" id="ms-jump-lab">Jump to</div>
          <div className="row" role="group" aria-labelledby="ms-jump-lab" id="ms-jumps">
            {JUMPS.map(([name], i) => <button key={name} type="button" data-j={i}>{name}</button>)}
          </div>
        </div>
        <p className="note">One US $1 bill is about 0.109 mm thick and weighs about 1 g. Heights are approximate.</p>
      </div>

      <div className="scene" role="img" aria-label="A stack of dollar bills growing past landmarks, with Pixie the cat on top">
        <canvas id="ms-cv" />
      </div>
    </div>
  );
}
