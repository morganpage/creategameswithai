"use client";

import { useEffect, useRef } from "react";

// Paper-folding simulator (companion to the Ask Pixie "fold paper 42 times" video).
// Thickness after n folds = t * 2^n. Footprint assumes an A4 sheet, halved each fold.
// Strip length needed uses Britney Gallivan's formula L = (pi t / 6)(2^n + 4)(2^n - 1).
const LY = 9.4607e15, A4 = 0.21 * 0.297, MAX = 103;
const MARKS: [number, string][] = [
  [0.00076, "A credit card"], [0.008, "A smartphone"], [0.3, "A ruler"], [1.8, "You"], [10, "3-storey house"],
  [96, "Elizabeth Tower (Big Ben)"], [330, "Eiffel Tower"], [828, "Burj Khalifa"], [8849, "Mount Everest"],
  [11000, "Airliners cruising"], [100e3, "Edge of space"], [400e3, "International Space Station"],
  [20.2e6, "GPS satellites"], [384.4e6, "The Moon"], [1.496e11, "The Sun"], [4.0175e16, "The nearest star"],
  [1e5 * LY, "Across the Milky Way"], [2.5e6 * LY, "Andromeda galaxy"], [93e9 * LY, "The observable universe"],
];
const JUMPS: [string, number][] = [["By hand (7)", 7], ["Record (13)", 13], ["The Moon", 384.4e6], ["The Sun", 1.496e11], ["The universe", 93e9 * LY]];
const PIXIE_FOOT_X = 101 / 208;

const nf = (v: number, d = 0) => v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
function count(n: number) {
  if (n < 1e6) return nf(n);
  for (const [d, w] of [[1e30, "nonillion"], [1e27, "octillion"], [1e24, "septillion"], [1e21, "sextillion"], [1e18, "quintillion"],
    [1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"]] as const)
    if (n >= d) return nf(n / d, 1) + " " + w;
  return nf(n);
}
function len(m: number) {
  if (m < 0.01) return nf(m * 1000, 1) + " mm";
  if (m < 1) return nf(m * 100, 1) + " cm";
  if (m < 1000) return nf(m, 1) + " m";
  if (m < 1e9) return nf(m / 1000, m < 1e5 ? 1 : 0) + " km";
  if (m < 1e12) return nf(m / 1e9) + " million km";
  if (m < 1e15) return nf(m / 1e12, 1) + " billion km";
  const ly = m / LY;
  if (ly < 1e6) return nf(ly, ly < 10 ? 1 : 0) + " light-years";
  if (ly < 1e9) return nf(ly / 1e6, 1) + " million light-years";
  if (ly < 1e12) return nf(ly / 1e9) + " billion light-years";
  return count(ly / 93e9) + " times the observable universe";
}
function small(m: number) {
  if (m >= 0.01) return nf(m * 100, 1) + " cm";
  if (m >= 1e-3) return nf(m * 1000, 1) + " mm";
  if (m >= 1e-6) return nf(m * 1e6) + " micrometres";
  if (m >= 1e-10) return nf(m * 1e9, m < 1e-9 ? 1 : 0) + " nanometres";
  return "smaller than an atom";
}
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;

export default function PaperFold() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => el.querySelector(s) as T;
    const fo = q("#pf-n"), th = q("#pf-th"), ly = q("#pf-ly"), ft = q("#pf-ft"), st = q("#pf-st"), next = q("#pf-next");
    const slider = q<HTMLInputElement>("#pf-s"), tIn = q<HTMLInputElement>("#pf-t"), play = q<HTMLButtonElement>("#pf-play");
    const cv = q<HTMLCanvasElement>("#pf-cv"), cx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const ac = new AbortController(), on = { signal: ac.signal };

    let t = 1e-4, n = 7, shown = 7, playing = false, last = 0, raf = 0, W = 0, H = 0, dpr = 1, wait = 0;
    const img = new Image();
    img.onload = () => draw();
    img.src = "/sims/money-stack/pixie.png";

    function draw() {
      if (!W) return;
      const h = t * 2 ** shown;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const view = Math.max(h * 1.6, 0.03);
      const alt = Math.min(1, Math.max(0, (Math.log10(view) - 3.5) / 2));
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
      if (view > 2.5e8 && view < 1e11) {   // the Moon, beside the tower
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
      cx.fillStyle = "#fafaf4"; cx.fillRect(sx - sw / 2, sy, sw, shh);
      cx.strokeStyle = "#1e1c28"; cx.lineWidth = 2; cx.strokeRect(sx - sw / 2, sy, sw, shh);
      cx.strokeStyle = "rgba(150,150,165,.6)"; cx.lineWidth = 1;
      for (let k = sy + 7; k < ground - 2; k += 7) { cx.beginPath(); cx.moveTo(sx - sw / 2 + 2, k); cx.lineTo(sx + sw / 2 - 2, k); cx.stroke(); }
      if (img.complete && img.naturalWidth) {
        const ph = Math.min(120, H * 0.26), pw = ph * img.naturalWidth / img.naturalHeight;
        const bob = playing && !reduce.matches ? Math.abs(Math.sin(performance.now() / 180)) * 4 : 0;
        cx.drawImage(img, sx - pw * PIXIE_FOOT_X, sy - ph - bob + 2, pw, ph);
      }
    }

    function update() {
      const h = t * 2 ** n;
      fo.textContent = String(n); th.textContent = len(h); ly.textContent = count(2 ** n);
      ft.textContent = small(Math.sqrt(A4 / 2 ** n));
      st.textContent = len((Math.PI * t / 6) * (2 ** n + 4) * (2 ** n - 1));
      const nx = MARKS.find(m => m[0] > h * 1.0001);
      next.replaceChildren();
      if (nx) {
        const k = Math.ceil(Math.log2(nx[0] / t) - 1e-9), s = document.createElement("span");
        s.textContent = `fold ${k}`;
        next.append(`Next up: ${nx[1]} (${len(nx[0])}), at `, s);
      } else next.textContent = "Wider than the observable universe. Pixie has run out of things to pass.";
      slider.value = String(n);
      slider.setAttribute("aria-valuetext", `${n} folds, ${len(h)}`);
    }
    const setN = (k: number) => { n = Math.min(MAX, Math.max(0, Math.round(k))); update(); if (reduce.matches || !playing) { shown = n; draw(); } };
    function animate(now: number) {   // ease the tower toward the current fold count
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (playing && (wait -= dt) <= 0) { if (n >= MAX) stop(); else { n++; update(); wait = n < 20 ? 0.55 : 0.3; } }
      shown += (n - shown) * Math.min(1, dt * 9);
      if (Math.abs(n - shown) < 0.002) shown = n;
      draw();
      if (playing || shown !== n) raf = requestAnimationFrame(animate);
    }
    const kick = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(animate); };
    const stop = () => { playing = false; play.textContent = n >= MAX ? "Done" : "Auto-fold"; };
    const go = (k: number) => { n = Math.min(MAX, Math.max(0, Math.round(k))); update(); if (reduce.matches) { shown = n; draw(); } else kick(); };
    function size() {
      dpr = window.devicePixelRatio || 1; const r = cv.getBoundingClientRect();
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; draw();
    }

    q("#pf-fold").addEventListener("click", () => go(n + 1), on);
    q("#pf-unfold").addEventListener("click", () => go(n - 1), on);
    play.addEventListener("click", () => {
      if (playing) return stop();
      if (n >= MAX) { n = 0; shown = 0; }
      playing = true; wait = 0.3; play.textContent = "Pause"; update(); kick();
    }, on);
    q("#pf-reset").addEventListener("click", () => { playing = false; setN(0); stop(); shown = 0; draw(); }, on);
    slider.addEventListener("input", () => { playing = false; setN(+slider.value); stop(); shown = n; draw(); }, on);
    tIn.addEventListener("input", () => { const v = +tIn.value; if (v > 0) { t = v / 1000; update(); shown = n; draw(); } }, on);
    q("#pf-jumps").addEventListener("click", e => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-j]"); if (!b) return;
      playing = false; const v = JUMPS[+b.dataset.j!][1];
      go(v < 200 ? v : Math.ceil(Math.log2(v / t) - 1e-9)); stop();
    }, on);

    const ro = new ResizeObserver(size); ro.observe(cv);
    update();
    return () => { ac.abort(); ro.disconnect(); cancelAnimationFrame(raf); playing = false; };
  }, []);

  return (
    <div ref={root} className="wrap sim">
      <div className="panel">
        <div>
          <div className="lab">Folds</div>
          <div className="bal" id="pf-n">7</div>
        </div>
        <div className="stats">
          <div><span className="lab">Thickness</span><b id="pf-th">12.8 mm</b></div>
          <div><span className="lab">Layers</span><b id="pf-ly">128</b></div>
          <div><span className="lab">Footprint (A4)</span><b id="pf-ft">2.2 cm</b></div>
        </div>
        <div className="next" id="pf-next" aria-live="polite">Next up: A ruler (30.0 cm), at fold 12</div>

        <div>
          <div className="row">
            <button id="pf-fold" className="play" type="button">Fold</button>
            <button id="pf-unfold" type="button">Unfold</button>
            <button id="pf-play" type="button">Auto-fold</button>
            <button id="pf-reset" type="button">Reset</button>
          </div>
          <label className="lab" htmlFor="pf-s" style={{ display: "block", marginTop: 10 }}>Number of folds</label>
          <input type="range" id="pf-s" min="0" max={MAX} step="1" defaultValue="7" />
        </div>

        <div>
          <div className="lab" id="pf-jump-lab">Jump to</div>
          <div className="row" role="group" aria-labelledby="pf-jump-lab" id="pf-jumps">
            {JUMPS.map(([name], i) => <button key={name} type="button" data-j={i}>{name}</button>)}
          </div>
          <div className="row" style={{ marginTop: 8 }}>
            <label className="lab" htmlFor="pf-t">Paper thickness (mm)</label>
            <input className="num" id="pf-t" type="number" min="0.01" step="any" defaultValue="0.1" inputMode="decimal" />
          </div>
        </div>
        <p className="note">Strip of paper you would need for this many folds: <b id="pf-st">0.4 m</b> (Gallivan&apos;s formula).</p>
      </div>

      <div className="scene" role="img" aria-label="A folded sheet of paper growing into a tower past landmarks, with Pixie the cat on top">
        <canvas id="pf-cv" />
      </div>
    </div>
  );
}
