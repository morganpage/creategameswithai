"use client";

import { useEffect, useRef } from "react";

// Rice-on-a-chessboard simulator (companion to the Ask Pixie "Rice on a Chessboard" video).
// Square n holds 2^(n-1) grains (square 1 = one grain). A grain of long-grain white rice is about 7 mm long
// and weighs about 25 mg. World rice production is about 550 million tonnes a year (FAO, 2024/25, milled).
const LY = 9.4607e15, MAX = 64, YEAR_S = 365.25 * 86400;
const GRAIN_M = 7e-3, GRAIN_KG = 25e-6, HARVEST_KG = 550e9;
const MARKS: [number, string][] = [
  [0.3, "A ruler"], [1.8, "You"], [10, "3-storey house"],
  [96, "Elizabeth Tower (Big Ben)"], [330, "Eiffel Tower"], [828, "Burj Khalifa"], [8849, "Mount Everest"],
  [11000, "Airliners cruising"], [100e3, "Edge of space"], [400e3, "International Space Station"],
  [20.2e6, "GPS satellites"], [384.4e6, "The Moon"], [1.496e11, "The Sun"], [4.0175e16, "The nearest star"],
];
const JUMPS: [string, number][] = [["Square 8", 8], ["Eiffel Tower", 17], ["Square 32", 32], ["The Moon", 37], ["The Sun", 46], ["Square 64", 64]];
const PIXIE_FOOT_X = 101 / 208;

const nf = (v: number, d = 0) => v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
const BIG = [[1e21, "sextillion"], [1e18, "quintillion"], [1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"]] as const;
function count(n: number) {
  if (n < 1e6) return nf(n);
  for (const [d, w] of BIG) if (n >= d) return nf(n / d, 1) + " " + w;
  return nf(n);
}
function len(m: number) {
  if (m < 0.01) return nf(m * 1000, 1) + " mm";
  if (m < 1) return nf(m * 100, 1) + " cm";
  if (m < 1000) return nf(m, 1) + " m";
  if (m < 1e9) return nf(m / 1000, m < 1e5 ? 1 : 0) + " km";
  if (m < 1e12) return nf(m / 1e9) + " million km";
  if (m < 1e15) return nf(m / 1e12, 1) + " billion km";
  return nf(m / LY, m / LY < 100 ? 1 : 0) + " light-years";
}
function mass(kg: number) {
  if (kg < 1) return nf(kg * 1000, kg < 0.001 ? 3 : 1) + " g";
  if (kg < 1000) return nf(kg, 1) + " kg";
  const t = kg / 1000;
  if (t < 1e6) return nf(t) + " tonnes";
  return count(t) + " tonnes";
}
function span(s: number) {   // how long the world takes to grow this much rice
  if (s < 1e-6) return nf(s * 1e9, 1) + " nanoseconds";
  if (s < 1e-3) return nf(s * 1e6, 1) + " microseconds";
  if (s < 1) return nf(s * 1000, 1) + " milliseconds";
  if (s < 60) return nf(s, 1) + " seconds";
  if (s < 3600) return nf(s / 60, 1) + " minutes";
  if (s < 86400) return nf(s / 3600, 1) + " hours";
  if (s < YEAR_S) return nf(s / 86400, 1) + " days";
  const y = s / YEAR_S;
  return nf(y, y < 10 ? 1 : 0) + (y < 1.05 ? " year" : " years");
}
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;

export default function RiceChessboard() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => el.querySelector(s) as T;
    const sqEl = q("#rc-sq"), gr = q("#rc-gr"), ln = q("#rc-ln"), wt = q("#rc-wt"), tot = q("#rc-tot"), next = q("#rc-next");
    const vs = q("#rc-vs"), cells = Array.from(el.querySelectorAll<HTMLElement>("#rc-board i"));
    const slider = q<HTMLInputElement>("#rc-s"), play = q<HTMLButtonElement>("#rc-play");
    const cv = q<HTMLCanvasElement>("#rc-cv"), cx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const ac = new AbortController(), on = { signal: ac.signal };

    let d = 8, shown = 8, playing = false, last = 0, raf = 0, W = 0, H = 0, dpr = 1, wait = 0;
    const img = new Image();
    img.onload = () => draw();
    img.src = "/sims/money-stack/pixie.png";
    const grains = (k: number) => 2 ** (k - 1);

    function draw() {
      if (!W) return;
      const h = GRAIN_M * grains(shown);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const view = Math.max(h * 1.6, 0.05);
      const alt = Math.min(1, Math.max(0, (Math.log10(view) - 3.5) / 2));
      const g = cx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgb(mix([118, 196, 236], [8, 12, 30], alt)));
      g.addColorStop(1, rgb(mix([196, 232, 248], [26, 40, 80], alt)));
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      if (alt > 0.3) {
        cx.fillStyle = `rgba(255,255,255,${(alt - 0.3) * 1.2})`;
        for (let i = 0; i < 70; i++) cx.fillRect((i * 97.3) % W, (i * 53.7) % (H * 0.8), 1.6, 1.6);
      }
      const ground = H - 34, topY = 18, sx = W * (W < 500 ? 0.22 : 0.3), sw = Math.min(40, W * 0.08);
      const y = (m: number) => ground - (m / view) * (ground - topY);
      const dark = alt > 0.45;
      if (view > 2.5e8 && view < 1e11) {   // the Moon, beside the line of rice
        const r = Math.max(9, 1.737e6 / view * (ground - topY));
        cx.fillStyle = "#deded4"; cx.beginPath(); cx.arc(sx - sw / 2 - 28, y(384.4e6), r, 0, 7); cx.fill();
      }
      if (view > 1e10 && view < 1e14) {    // the Sun
        const r = Math.max(12, 6.96e8 / view * (ground - topY));
        cx.fillStyle = "#ffc43c"; cx.beginPath(); cx.arc(sx - sw / 2 - 30, y(1.496e11), r, 0, 7); cx.fill();
      }
      cx.font = "700 13px system-ui, sans-serif"; cx.textBaseline = "bottom";
      let lastY = -Infinity;
      for (let i = MARKS.length - 1; i >= 0; i--) {
        const [m, name] = MARKS[i]; if (m > view) continue;
        const yy = y(m);
        if ((lastY !== -Infinity && yy - lastY < 20) || ground - yy < 8) continue;
        lastY = yy;
        cx.strokeStyle = dark ? "rgba(255,255,255,.45)" : "rgba(20,40,60,.45)"; cx.setLineDash([6, 6]); cx.lineWidth = 1.5;
        cx.beginPath(); cx.moveTo(sx + sw / 2 + 8, yy); cx.lineTo(W - 10, yy); cx.stroke(); cx.setLineDash([]);
        cx.fillStyle = dark ? "#fff" : "#13283a";
        const room = W - (sx + sw / 2 + 14) - 6;
        let label = `${name} · ${len(m)}`;
        if (cx.measureText(label).width > room) label = `${name.replace(/\s*\(.*\)/, "")} · ${len(m)}`;
        for (let fs = 13; fs > 10 && cx.measureText(label).width > room; fs--) cx.font = `700 ${fs - 1}px system-ui, sans-serif`;
        cx.fillText(label, sx + sw / 2 + 14, yy - 3);
        cx.font = "700 13px system-ui, sans-serif";
      }
      cx.fillStyle = "#6fae5a"; cx.fillRect(0, ground, W, H - ground);
      cx.fillStyle = "#4f8c3f"; cx.fillRect(0, ground, W, 4);
      // a small chessboard on the grass, with the line of rice standing on it
      const bw = sw * 2.6, bh = 12;
      cx.fillStyle = "#5c3820"; cx.fillRect(sx - bw / 2, ground - bh + 6, bw, bh);
      for (let c = 0; c < 8; c++) { cx.fillStyle = c % 2 ? "#96603c" : "#f0d9b5"; cx.fillRect(sx - bw / 2 + 2 + c * (bw - 4) / 8, ground - bh + 6, (bw - 4) / 8, 5); }
      const base = ground - bh + 6;
      const sy = Math.min(base - (h / view) * (ground - topY), base - 1), shh = base - sy;
      cx.fillStyle = "#faf4de"; cx.fillRect(sx - sw / 2, sy, sw, shh);
      cx.fillStyle = "#fffdf4"; cx.fillRect(sx - sw / 2 + 4, sy, 5, shh);
      cx.strokeStyle = "#1e1c28"; cx.lineWidth = 2; cx.strokeRect(sx - sw / 2, sy, sw, shh);
      const ring = (GRAIN_M / view) * (ground - topY);   // one line per grain while grains are visible
      if (ring >= 4) {
        cx.strokeStyle = "rgba(176,160,120,.8)"; cx.lineWidth = 1;
        for (let k = base - ring; k > sy + 2; k -= ring) { cx.beginPath(); cx.moveTo(sx - sw / 2 + 2, k); cx.lineTo(sx + sw / 2 - 2, k); cx.stroke(); }
      }
      if (img.complete && img.naturalWidth) {
        const ph = Math.min(120, H * 0.26), pw = ph * img.naturalWidth / img.naturalHeight;
        const bob = playing && !reduce.matches ? Math.abs(Math.sin(performance.now() / 180)) * 4 : 0;
        cx.drawImage(img, sx - pw * PIXIE_FOOT_X, sy - ph - bob + 2, pw, ph);
      }
    }

    function update() {
      const n = grains(d), h = GRAIN_M * n, kg = GRAIN_KG * n;
      sqEl.textContent = `Square ${d} of 64`; gr.textContent = count(n) + (n === 1 ? " grain" : " grains");
      ln.textContent = len(h); wt.textContent = mass(kg); tot.textContent = count(2 ** d - 1);
      cells.forEach((c, i) => c.classList.toggle("on", i < d));
      vs.replaceChildren();
      const s = document.createElement("b");
      s.textContent = span((kg / HARVEST_KG) * YEAR_S);
      vs.append("The whole world grows this square's rice in ", s);
      const nx = MARKS.find(m => m[0] > h * 1.0001);
      next.replaceChildren();
      if (nx) {
        const k = Math.ceil(Math.log2(nx[0] / GRAIN_M) - 1e-9) + 1, sp = document.createElement("span");
        sp.textContent = `square ${k}`;
        next.append(`Next up: ${nx[1]} (${len(nx[0])}), on `, sp);
      } else next.textContent = "Past the nearest star. Pixie has run out of things to pass.";
      slider.value = String(d);
      slider.setAttribute("aria-valuetext", `Square ${d}, ${count(n)} grains`);
    }
    const setD = (k: number) => { d = Math.min(MAX, Math.max(1, Math.round(k))); update(); if (reduce.matches || !playing) { shown = d; draw(); } };
    function animate(now: number) {   // ease the line toward the current square
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (playing && (wait -= dt) <= 0) { if (d >= MAX) stop(); else { d++; update(); wait = d < 33 ? 0.5 : 0.3; } }
      shown += (d - shown) * Math.min(1, dt * 9);
      if (Math.abs(d - shown) < 0.002) shown = d;
      draw();
      if (playing || shown !== d) raf = requestAnimationFrame(animate);
    }
    const kick = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(animate); };
    const stop = () => { playing = false; play.textContent = d >= MAX ? "Done" : "Auto-double"; };
    const go = (k: number) => { d = Math.min(MAX, Math.max(1, Math.round(k))); update(); if (reduce.matches) { shown = d; draw(); } else kick(); };
    function size() {
      dpr = window.devicePixelRatio || 1; const r = cv.getBoundingClientRect();
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; draw();
    }

    q("#rc-next-sq").addEventListener("click", () => go(d + 1), on);
    q("#rc-prev-sq").addEventListener("click", () => go(d - 1), on);
    play.addEventListener("click", () => {
      if (playing) return stop();
      if (d >= MAX) { d = 1; shown = 1; }
      playing = true; wait = 0.3; play.textContent = "Pause"; update(); kick();
    }, on);
    q("#rc-reset").addEventListener("click", () => { playing = false; setD(1); stop(); shown = 1; draw(); }, on);
    slider.addEventListener("input", () => { playing = false; setD(+slider.value); stop(); shown = d; draw(); }, on);
    q("#rc-jumps").addEventListener("click", e => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-j]"); if (!b) return;
      playing = false; go(JUMPS[+b.dataset.j!][1]); stop();
    }, on);
    q("#rc-board").addEventListener("click", e => {
      const c = (e.target as HTMLElement).closest<HTMLElement>("[data-n]"); if (!c) return;
      playing = false; go(+c.dataset.n!); stop();
    }, on);

    const ro = new ResizeObserver(size); ro.observe(cv);
    update();
    return () => { ac.abort(); ro.disconnect(); cancelAnimationFrame(raf); playing = false; };
  }, []);

  return (
    <div ref={root} className="wrap sim">
      <style>{`
        .rc-board{display:grid;grid-template-columns:repeat(8,1fr);gap:0;max-width:240px;border:3px solid #1e1c28;border-radius:6px;overflow:hidden}
        .rc-board i{aspect-ratio:1;cursor:pointer;position:relative}
        .rc-board i:nth-child(16n+1),.rc-board i:nth-child(16n+3),.rc-board i:nth-child(16n+5),.rc-board i:nth-child(16n+7),
        .rc-board i:nth-child(16n+10),.rc-board i:nth-child(16n+12),.rc-board i:nth-child(16n+14),.rc-board i:nth-child(16n+16){background:#f0d9b5}
        .rc-board i{background:#96603c}
        .rc-board i.on::after{content:"";position:absolute;inset:28%;border-radius:40%;background:#faf4de;box-shadow:0 0 0 1px #b0a078}
      `}</style>
      <div className="panel">
        <div>
          <div className="lab" id="rc-sq">Square 8 of 64</div>
          <div className="bal" id="rc-gr">128 grains</div>
        </div>
        <div className="stats">
          <div><span className="lab">Grains end to end</span><b id="rc-ln">89.6 cm</b></div>
          <div><span className="lab">Weight</span><b id="rc-wt">3.2 g</b></div>
          <div><span className="lab">Whole board so far</span><b id="rc-tot">255</b></div>
        </div>
        <div className="next" id="rc-vs" aria-live="polite">The whole world grows this square&apos;s rice in <b>183.6 nanoseconds</b></div>
        <div className="next" id="rc-next">Next up: You (1.8 m), on <span>square 10</span></div>

        <div>
          <div className="row">
            <button id="rc-next-sq" className="play" type="button">Next square</button>
            <button id="rc-prev-sq" type="button">Back a square</button>
            <button id="rc-play" type="button">Auto-double</button>
            <button id="rc-reset" type="button">Reset</button>
          </div>
          <label className="lab" htmlFor="rc-s" style={{ display: "block", marginTop: 10 }}>Square</label>
          <input type="range" id="rc-s" min="1" max={MAX} step="1" defaultValue="8" />
        </div>

        <div>
          <div className="lab" id="rc-jump-lab">Jump to</div>
          <div className="row" role="group" aria-labelledby="rc-jump-lab" id="rc-jumps">
            {JUMPS.map(([name], i) => <button key={name} type="button" data-j={i}>{name}</button>)}
          </div>
        </div>
        <div>
          <div className="lab" style={{ marginBottom: 6 }}>The board (tap a square)</div>
          <div className="rc-board" id="rc-board" aria-hidden="true">
            {Array.from({ length: 64 }, (_, i) => <i key={i} data-n={i + 1} className={i < 8 ? "on" : ""} />)}
          </div>
        </div>
        <p className="note">Square 1 holds one grain, and every square doubles the one before. One grain of long-grain rice is about 7 mm long and weighs about 25 mg.</p>
      </div>

      <div className="scene" role="img" aria-label="A line of rice grains, laid end to end, rising past landmarks as each chessboard square doubles, with Pixie the cat on top">
        <canvas id="rc-cv" />
      </div>
    </div>
  );
}
