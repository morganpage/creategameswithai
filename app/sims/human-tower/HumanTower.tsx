"use client";

import { useEffect, useRef } from "react";

// Human tower simulator (companion to the Ask Pixie "everyone on each other's shoulders" video).
// Tower height = people x shoulder height (1.4 m by default). Weight on the bottom person = (people - 1) x 50 kg.
const MAX = 117e9, ALIVE = 8.24e9, KG = 50, C = 2.998e8;
const MARKS: [number, string][] = [
  [1.8, "You"], [10, "3-storey house"], [96, "Elizabeth Tower (Big Ben)"], [330, "Eiffel Tower"], [828, "Burj Khalifa"],
  [8849, "Mount Everest"], [11000, "Airliners cruising"], [100e3, "Edge of space"], [400e3, "International Space Station"],
  [20.2e6, "GPS satellites"], [384.4e6, "The Moon"], [38e9, "Venus, at its closest"], [54.6e9, "Mars, at its closest"],
  [1.496e11, "The Sun"],
];
const JUMPS: [string, number][] = [["Big Ben", 96], ["Burj Khalifa", 828], ["Space", 100e3], ["The Moon", 384.4e6],
  ["Everyone alive", -ALIVE], ["Everyone ever", -MAX]];   // negative = a number of people, not a height
const SHIRTS = ["#ef476f", "#06aa8c", "#ffb428", "#4285f4", "#9c59d1", "#ff783c"];
const SKINS = ["#ffdbac", "#f1c27d", "#e0ac69", "#c68642", "#8d5524", "#5c3a21"];
const PIXIE_FOOT_X = 101 / 208;
const SMAX = 1000, LMAX = Math.log10(MAX);

const nf = (v: number, d = 0) => v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
function count(n: number) {
  if (n < 1e6) return nf(n);
  for (const [d, w] of [[1e9, "billion"], [1e6, "million"]] as const) if (n >= d) return nf(n / d, 1) + " " + w;
  return nf(n);
}
function len(m: number) {
  if (m < 1000) return nf(m, 1) + " m";
  if (m < 1e9) return nf(m / 1000, m < 1e5 ? 1 : 0) + " km";
  if (m < 1e11) return nf(m / 1e9, 1) + " million km";
  return nf(m / 1e9) + " million km";
}
function mass(kg: number) {
  if (kg <= 0) return "nobody (yet)";
  if (kg < 1000) return nf(kg) + " kg";
  if (kg < 1e9) return nf(kg / 1000, kg < 1e4 ? 1 : 0) + " tonnes";
  return count(kg / 1000).replace(".0 ", " ") + " tonnes";
}
function light(m: number) {
  const s = m / C;
  if (s >= 60) return `${Math.floor(s / 60)} min ${nf(s % 60)} s`;
  if (s >= 1) return nf(s, 1) + " seconds";
  if (s >= 1e-3) return nf(s * 1e3, 2) + " milliseconds";
  if (s >= 1e-6) return nf(s * 1e6, 2) + " microseconds";
  return nf(s * 1e9, 1) + " nanoseconds";
}
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;
const toS = (n: number) => Math.round(Math.log10(Math.max(1, n)) / LMAX * SMAX);
const fromS = (s: number) => Math.max(1, Math.round(10 ** (s / SMAX * LMAX)));

export default function HumanTower() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => el.querySelector(s) as T;
    const np = q("#ht-n"), hi = q("#ht-h"), wt = q("#ht-w"), lt = q("#ht-l"), next = q("#ht-next");
    const slider = q<HTMLInputElement>("#ht-s"), pIn = q<HTMLInputElement>("#ht-p"), play = q<HTMLButtonElement>("#ht-play");
    const cv = q<HTMLCanvasElement>("#ht-cv"), cx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const ac = new AbortController(), on = { signal: ac.signal };

    let p = 1.4, n = 69, shown = 69, playing = false, last = 0, raf = 0, W = 0, H = 0, dpr = 1, wait = 0;
    const img = new Image();
    img.onload = () => draw();
    img.src = "/sims/money-stack/pixie.png";

    function person(x: number, feet: number, ppx: number, i: number) {
      const hh = ppx / 0.82, w = Math.max(1.5, hh * 0.13), hip = feet - hh * 0.47, sh = feet - ppx;
      cx.lineWidth = hh > 60 ? 2 : 1; cx.strokeStyle = "#1e1c28";
      cx.fillStyle = "#323c5a";
      for (const s of [-1, 1]) {
        cx.beginPath(); cx.moveTo(x + s * w * 0.05, hip); cx.lineTo(x + s * w * 0.8, hip);
        cx.lineTo(x + s * w, feet); cx.lineTo(x + s * w * 0.62, feet); cx.closePath(); cx.fill(); if (hh > 20) cx.stroke();
      }
      cx.fillStyle = SHIRTS[i % SHIRTS.length];
      cx.fillRect(x - w, sh, w * 2, hip - sh + 1); if (hh > 20) cx.strokeRect(x - w, sh, w * 2, hip - sh + 1);
      if (hh > 20) for (const s of [-1, 1]) { cx.fillRect(x + s * w * 1.19 - w * 0.19, sh + 2, w * 0.38, hh * 0.38); cx.strokeRect(x + s * w * 1.19 - w * 0.19, sh + 2, w * 0.38, hh * 0.38); }
      const r = hh * 0.075;
      if (r > 1.2) {
        cx.fillStyle = SKINS[(i * 7) % SKINS.length];
        cx.beginPath(); cx.arc(x, feet - hh + r, r, 0, 7); cx.fill(); if (hh > 20) cx.stroke();
        if (hh > 50) { cx.fillStyle = "#3c281e"; cx.beginPath(); cx.arc(x, feet - hh + r, r, Math.PI, 0); cx.fill(); }
      }
    }

    function draw() {
      if (!W) return;
      const nn = Math.max(1, Math.floor(shown + 1e-6)), h = nn * p, hc = Math.max(1, shown) * p;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const view = Math.max(hc * 1.6, 3);
      const alt = Math.min(1, Math.max(0, (Math.log10(view) - 3.5) / 2));
      const g = cx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, rgb(mix([118, 196, 236], [8, 12, 30], alt)));
      g.addColorStop(1, rgb(mix([196, 232, 248], [26, 40, 80], alt)));
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
      if (alt > 0.3) {
        cx.fillStyle = `rgba(255,255,255,${(alt - 0.3) * 1.2})`;
        for (let i = 0; i < 70; i++) cx.fillRect((i * 97.3) % W, (i * 53.7) % (H * 0.8), 1.6, 1.6);
      }
      const ground = H - 34, topY = 18, sx = W * (W < 500 ? 0.22 : 0.3), sw = 24;
      const y = (m: number) => ground - (m / view) * (ground - topY);
      const dark = alt > 0.45;
      if (view > 2.5e8 && view < 1e11) {
        const r = Math.max(9, 1.737e6 / view * (ground - topY));
        cx.fillStyle = "#deded4"; cx.beginPath(); cx.arc(sx - 40, y(384.4e6), r, 0, 7); cx.fill();
      }
      if (view > 1e10) {
        const r = Math.max(12, 6.96e8 / view * (ground - topY));
        cx.fillStyle = "#ffc43c"; cx.beginPath(); cx.arc(sx - 42, y(1.496e11), r, 0, 7); cx.fill();
      }
      cx.font = "700 13px system-ui, sans-serif"; cx.textBaseline = "bottom";
      let lastY = -Infinity;
      for (let i = MARKS.length - 1; i >= 0; i--) {
        const [m, name] = MARKS[i]; if (m > view) continue;
        const yy = y(m);
        if ((lastY !== -Infinity && yy - lastY < 20) || ground - yy < 8) continue;
        lastY = yy;
        cx.strokeStyle = dark ? "rgba(255,255,255,.45)" : "rgba(20,40,60,.45)"; cx.setLineDash([6, 6]); cx.lineWidth = 1.5;
        cx.beginPath(); cx.moveTo(sx + sw / 2 + 30, yy); cx.lineTo(W - 10, yy); cx.stroke(); cx.setLineDash([]);
        cx.fillStyle = dark ? "#fff" : "#13283a";
        const room = W - (sx + sw / 2 + 36) - 6;
        let label = `${name} · ${len(m)}`;
        if (cx.measureText(label).width > room) label = `${name.replace(/\s*\(.*\)/, "").replace(/, at its closest/, "")} · ${len(m)}`;
        for (let fs = 13; fs > 10 && cx.measureText(label).width > room; fs--) cx.font = `700 ${fs - 1}px system-ui, sans-serif`;
        cx.fillText(label, sx + sw / 2 + 36, yy - 3);
        cx.font = "700 13px system-ui, sans-serif";
      }
      cx.fillStyle = "#6fae5a"; cx.fillRect(0, ground, W, H - ground);
      cx.fillStyle = "#4f8c3f"; cx.fillRect(0, ground, W, 4);
      const ppx = p / view * (ground - topY), sy = Math.min(y(h), ground - 1);
      if (ppx >= 8) {
        for (let i = 0; i < Math.min(nn, (ground - topY) / ppx + 2); i++) person(sx, ground - i * ppx, ppx, i);
      } else {
        let k = 0;
        for (let yy = ground; yy > sy; yy -= 6) { cx.fillStyle = SHIRTS[k++ % SHIRTS.length]; cx.fillRect(sx - sw / 2, Math.max(sy, yy - 6), sw, Math.min(6, yy - sy)); }
        cx.strokeStyle = "#1e1c28"; cx.lineWidth = 2; cx.strokeRect(sx - sw / 2, sy, sw, ground - sy);
      }
      if (img.complete && img.naturalWidth) {
        const ph = Math.min(120, H * 0.26), pw = ph * img.naturalWidth / img.naturalHeight;
        const bob = playing && !reduce.matches ? Math.abs(Math.sin(performance.now() / 180)) * 4 : 0;
        const head = ppx >= 8 ? ppx * 0.22 : 0;
        cx.drawImage(img, sx - pw * PIXIE_FOOT_X, sy - head - ph - bob + 2, pw, ph);
      }
    }

    function update() {
      const h = n * p;
      np.textContent = count(n); hi.textContent = len(h); wt.textContent = mass((n - 1) * KG); lt.textContent = light(h);
      const nx = MARKS.find(m => m[0] > h * 1.0001);
      next.replaceChildren();
      if (nx) {
        const s = document.createElement("span");
        s.textContent = `${count(Math.ceil(nx[0] / p - 1e-9))} people`;
        next.append(`Next up: ${nx[1]} (${len(nx[0])}), at `, s);
      } else next.textContent = "Past the Sun. Pixie has run out of things to pass.";
      if (n >= ALIVE * 0.9999 && n < MAX) next.append(n < ALIVE * 1.0001 ? " · This is everyone alive today." : "");
      slider.value = String(toS(n));
      slider.setAttribute("aria-valuetext", `${count(n)} people, ${len(h)}`);
    }
    function animate(now: number) {   // ease the tower toward the current count, on a log scale
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (playing && (wait -= dt) <= 0) {
        if (n >= MAX) stop();
        else { n = Math.min(MAX, Math.max(n + 1, Math.ceil(n * (n < 100 ? 1.12 : 1.35)))); update(); wait = n < 30 ? 0.35 : 0.12; }
      }
      const ls = Math.log(Math.max(1, shown)), ln = Math.log(n);
      const nl = ls + (ln - ls) * Math.min(1, dt * 9);
      shown = Math.abs(ln - nl) < 0.0005 ? n : Math.exp(nl);
      draw();
      if (playing || shown !== n) raf = requestAnimationFrame(animate);
    }
    const kick = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(animate); };
    const stop = () => { playing = false; play.textContent = n >= MAX ? "Done" : "Auto-build"; };
    const go = (k: number) => { n = Math.min(MAX, Math.max(1, Math.round(k))); update(); if (reduce.matches) { shown = n; draw(); } else kick(); };
    function size() {
      dpr = window.devicePixelRatio || 1; const r = cv.getBoundingClientRect();
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; draw();
    }

    q("#ht-add").addEventListener("click", () => go(n + 1), on);
    q("#ht-x10").addEventListener("click", () => go(n * 10), on);
    play.addEventListener("click", () => {
      if (playing) return stop();
      if (n >= MAX) { n = 1; shown = 1; }
      playing = true; wait = 0.3; play.textContent = "Pause"; update(); kick();
    }, on);
    q("#ht-reset").addEventListener("click", () => { playing = false; n = 1; shown = 1; update(); stop(); draw(); }, on);
    slider.addEventListener("input", () => { playing = false; n = fromS(+slider.value); update(); stop(); shown = n; draw(); }, on);
    pIn.addEventListener("input", () => { const v = +pIn.value; if (v > 0) { p = v; update(); draw(); } }, on);
    q("#ht-jumps").addEventListener("click", e => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-j]"); if (!b) return;
      playing = false; const v = JUMPS[+b.dataset.j!][1];
      go(v < 0 ? -v : Math.ceil(v / p - 1e-9)); stop();
    }, on);

    const ro = new ResizeObserver(size); ro.observe(cv);
    update();
    return () => { ac.abort(); ro.disconnect(); cancelAnimationFrame(raf); playing = false; };
  }, []);

  return (
    <div ref={root} className="wrap sim">
      <div className="panel">
        <div>
          <div className="lab">People in the tower</div>
          <div className="bal" id="ht-n">69</div>
        </div>
        <div className="stats">
          <div><span className="lab">Tower height</span><b id="ht-h">96.6 m</b></div>
          <div><span className="lab">Weight on the bottom person</span><b id="ht-w">3.4 tonnes</b></div>
          <div><span className="lab">Light climbs it in</span><b id="ht-l">322.2 nanoseconds</b></div>
        </div>
        <div className="next" id="ht-next" aria-live="polite">Next up: Eiffel Tower (330.0 m), at 236 people</div>

        <div>
          <div className="row">
            <button id="ht-add" className="play" type="button">Add a person</button>
            <button id="ht-x10" type="button">×10</button>
            <button id="ht-play" type="button">Auto-build</button>
            <button id="ht-reset" type="button">Reset</button>
          </div>
          <label className="lab" htmlFor="ht-s" style={{ display: "block", marginTop: 10 }}>Number of people</label>
          <input type="range" id="ht-s" min="0" max={SMAX} step="1" defaultValue={toS(69)} />
        </div>

        <div>
          <div className="lab" id="ht-jump-lab">Jump to</div>
          <div className="row" role="group" aria-labelledby="ht-jump-lab" id="ht-jumps">
            {JUMPS.map(([name], i) => <button key={name} type="button" data-j={i}>{name}</button>)}
          </div>
          <div className="row" style={{ marginTop: 8 }}>
            <label className="lab" htmlFor="ht-p">Shoulder height (m)</label>
            <input className="num" id="ht-p" type="number" min="0.1" step="any" defaultValue="1.4" inputMode="decimal" />
          </div>
        </div>
        <p className="note">Everyone alive is about 8.24 billion people. Everyone ever born is about 117 billion.</p>
      </div>

      <div className="scene" role="img" aria-label="People standing on each other's shoulders in a tower growing past landmarks, with Pixie the cat on top">
        <canvas id="ht-cv" />
      </div>
    </div>
  );
}
