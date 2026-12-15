"use client";

import { useEffect, useRef } from "react";

// Penny-doubling simulator (companion to the Ask Pixie "a penny doubled every day" video).
// Day d holds 2^(d-1) pennies (day 1 = one penny). A US cent is 1.52 mm thick and weighs 2.5 g (US Mint).
const LY = 9.4607e15, MAX = 70, MILLION = 1e6;
const PENNY_M = 1.52e-3, PENNY_KG = 2.5e-3;
const MARKS: [number, string][] = [
  [0.3, "A ruler"], [1.8, "You"], [10, "3-storey house"],
  [96, "Elizabeth Tower (Big Ben)"], [330, "Eiffel Tower"], [828, "Burj Khalifa"], [8849, "Mount Everest"],
  [11000, "Airliners cruising"], [100e3, "Edge of space"], [400e3, "International Space Station"],
  [20.2e6, "GPS satellites"], [384.4e6, "The Moon"], [1.496e11, "The Sun"], [4.0175e16, "The nearest star"],
];
const JUMPS: [string, number][] = [["Day 8", 8], ["Day 20", 20], ["Day 30", 30], ["The Moon", 39], ["The Sun", 48]];
const PIXIE_FOOT_X = 101 / 208;

const nf = (v: number, d = 0) => v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
const BIG = [[1e21, "sextillion"], [1e18, "quintillion"], [1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"]] as const;
function count(n: number) {
  if (n < 1e6) return nf(n);
  for (const [d, w] of BIG) if (n >= d) return nf(n / d, 1) + " " + w;
  return nf(n);
}
function money(dollars: number) {
  if (dollars < 1e7) return "$" + nf(dollars, 2);
  for (const [d, w] of BIG) if (dollars >= d) return "$" + nf(dollars / d, 2) + " " + w;
  return "$" + nf(dollars, 2);
}
function len(m: number) {
  if (m < 0.01) return nf(m * 1000, 1) + " mm";
  if (m < 1) return nf(m * 100, 1) + " cm";
  if (m < 1000) return nf(m, 1) + " m";
  if (m < 1e9) return nf(m / 1000, m < 1e5 ? 1 : 0) + " km";
  if (m < 1e12) return nf(m / 1e9) + " million km";
  if (m < 1e15) return nf(m / 1e12, 1) + " billion km";
  return nf(m / LY, 2) + " light-years";
}
function mass(kg: number) {
  if (kg < 1) return nf(kg * 1000, 1) + " g";
  if (kg < 1000) return nf(kg, 1) + " kg";
  const t = kg / 1000;
  if (t < 1e6) return nf(t) + " tonnes";
  return count(t) + " tonnes";
}
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;

export default function PennyDouble() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => el.querySelector(s) as T;
    const dayEl = q("#pd-day"), mo = q("#pd-mo"), pc = q("#pd-pc"), ht = q("#pd-ht"), wt = q("#pd-wt"), next = q("#pd-next");
    const vs = q("#pd-vs"), add = q("#pd-add");
    const slider = q<HTMLInputElement>("#pd-s"), play = q<HTMLButtonElement>("#pd-play");
    const cv = q<HTMLCanvasElement>("#pd-cv"), cx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const ac = new AbortController(), on = { signal: ac.signal };

    let d = 8, shown = 8, playing = false, last = 0, raf = 0, W = 0, H = 0, dpr = 1, wait = 0;
    const img = new Image();
    img.onload = () => draw();
    img.src = "/sims/money-stack/pixie.png";
    const pennies = (k: number) => 2 ** (k - 1);

    function draw() {
      if (!W) return;
      const h = PENNY_M * pennies(shown);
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
      const ground = H - 34, topY = 18, sx = W * (W < 500 ? 0.22 : 0.3), sw = Math.min(56, W * 0.11);
      const y = (m: number) => ground - (m / view) * (ground - topY);
      const dark = alt > 0.45;
      if (view > 2.5e8 && view < 1e11) {   // the Moon, beside the stack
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
      const sy = Math.min(y(h), ground - 1), shh = ground - sy;
      cx.fillStyle = "#c4763e"; cx.fillRect(sx - sw / 2, sy, sw, shh);
      cx.fillStyle = "#e8a268"; cx.fillRect(sx - sw / 2 + 4, sy, 6, shh);
      cx.strokeStyle = "#1e1c28"; cx.lineWidth = 2; cx.strokeRect(sx - sw / 2, sy, sw, shh);
      const ring = Math.max(4, Math.min(10, (PENNY_M / view) * (ground - topY)));   // one line per coin while coins are visible
      cx.strokeStyle = "rgba(120,66,30,.7)"; cx.lineWidth = 1;
      for (let k = ground - ring; k > sy + 2; k -= ring) { cx.beginPath(); cx.moveTo(sx - sw / 2 + 2, k); cx.lineTo(sx + sw / 2 - 2, k); cx.stroke(); }
      if (img.complete && img.naturalWidth) {
        const ph = Math.min(120, H * 0.26), pw = ph * img.naturalWidth / img.naturalHeight;
        const bob = playing && !reduce.matches ? Math.abs(Math.sin(performance.now() / 180)) * 4 : 0;
        cx.drawImage(img, sx - pw * PIXIE_FOOT_X, sy - ph - bob + 2, pw, ph);
      }
    }

    function update() {
      const n = pennies(d), dollars = n / 100, h = PENNY_M * n;
      dayEl.textContent = `Day ${d}`; mo.textContent = money(dollars);
      pc.textContent = count(n); ht.textContent = len(h); wt.textContent = mass(PENNY_KG * n);
      add.textContent = d === 1 ? "1 penny to start" : `${money(n / 200)} added today`;
      vs.replaceChildren();
      const s = document.createElement("b");
      if (dollars < MILLION) { s.textContent = money(MILLION - dollars); vs.append("The million is ahead by ", s); }
      else if (dollars < 10 * MILLION) { s.textContent = money(dollars - MILLION); vs.append("The penny is ahead by ", s); }
      else { s.textContent = count(dollars / MILLION) + " times"; vs.append("The penny is worth ", s, " the million"); }
      const nx = MARKS.find(m => m[0] > h * 1.0001);
      next.replaceChildren();
      if (nx) {
        const k = Math.ceil(Math.log2(nx[0] / PENNY_M) - 1e-9) + 1, sp = document.createElement("span");
        sp.textContent = `day ${k}`;
        next.append(`Next up: ${nx[1]} (${len(nx[0])}), on `, sp);
      } else next.textContent = "Past the nearest star. Pixie has run out of things to pass.";
      slider.value = String(d);
      slider.setAttribute("aria-valuetext", `Day ${d}, ${money(dollars)}`);
    }
    const setD = (k: number) => { d = Math.min(MAX, Math.max(1, Math.round(k))); update(); if (reduce.matches || !playing) { shown = d; draw(); } };
    function animate(now: number) {   // ease the stack toward the current day
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (playing && (wait -= dt) <= 0) { if (d >= MAX) stop(); else { d++; update(); wait = d < 31 ? 0.55 : 0.3; } }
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

    q("#pd-next-day").addEventListener("click", () => go(d + 1), on);
    q("#pd-prev-day").addEventListener("click", () => go(d - 1), on);
    play.addEventListener("click", () => {
      if (playing) return stop();
      if (d >= MAX) { d = 1; shown = 1; }
      playing = true; wait = 0.3; play.textContent = "Pause"; update(); kick();
    }, on);
    q("#pd-reset").addEventListener("click", () => { playing = false; setD(1); stop(); shown = 1; draw(); }, on);
    slider.addEventListener("input", () => { playing = false; setD(+slider.value); stop(); shown = d; draw(); }, on);
    q("#pd-jumps").addEventListener("click", e => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-j]"); if (!b) return;
      playing = false; go(JUMPS[+b.dataset.j!][1]); stop();
    }, on);

    const ro = new ResizeObserver(size); ro.observe(cv);
    update();
    return () => { ac.abort(); ro.disconnect(); cancelAnimationFrame(raf); playing = false; };
  }, []);

  return (
    <div ref={root} className="wrap sim">
      <div className="panel">
        <div>
          <div className="lab" id="pd-day">Day 8</div>
          <div className="bal" id="pd-mo">$1.28</div>
          <div className="lab" id="pd-add">$0.64 added today</div>
        </div>
        <div className="stats">
          <div><span className="lab">Pennies</span><b id="pd-pc">128</b></div>
          <div><span className="lab">Stack height</span><b id="pd-ht">19.5 cm</b></div>
          <div><span className="lab">Weight</span><b id="pd-wt">320.0 g</b></div>
        </div>
        <div className="next" id="pd-vs" aria-live="polite">The million is ahead by <b>$999,998.72</b></div>
        <div className="next" id="pd-next">Next up: A ruler (30.0 cm), on <span>day 9</span></div>

        <div>
          <div className="row">
            <button id="pd-next-day" className="play" type="button">Next day</button>
            <button id="pd-prev-day" type="button">Back a day</button>
            <button id="pd-play" type="button">Auto-double</button>
            <button id="pd-reset" type="button">Reset</button>
          </div>
          <label className="lab" htmlFor="pd-s" style={{ display: "block", marginTop: 10 }}>Day</label>
          <input type="range" id="pd-s" min="1" max={MAX} step="1" defaultValue="8" />
        </div>

        <div>
          <div className="lab" id="pd-jump-lab">Jump to</div>
          <div className="row" role="group" aria-labelledby="pd-jump-lab" id="pd-jumps">
            {JUMPS.map(([name], i) => <button key={name} type="button" data-j={i}>{name}</button>)}
          </div>
        </div>
        <p className="note">Day 1 is one penny, and the pile doubles every day. One US penny is 1.52 mm thick and weighs 2.5 g.</p>
      </div>

      <div className="scene" role="img" aria-label="A stack of pennies growing past landmarks as it doubles each day, with Pixie the cat on top">
        <canvas id="pd-cv" />
      </div>
    </div>
  );
}
