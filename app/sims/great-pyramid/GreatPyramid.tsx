"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BASE, DEFAULTS, GRADE, HEIGHT, HERODOTUS, SPACING, type Params, haulersAt, heightAt, run } from "./model";

const JOBS = [
  { key: "hauling", name: "Dragging stones", color: "#d9482b" },
  { key: "placing", name: "Placing blocks", color: "#f2b430" },
  { key: "quarrying", name: "Cutting stone", color: "#8a5a3c" },
  { key: "support", name: "Everyone else", color: "#2f6fb0" },
] as const;

const PRESETS: [string, Partial<Params>][] = [
  ["Middle guess", {}],
  ["Slow sledges", { speed: 0.195 }],
  ["Fast sledges", { speed: 0.5 }],
  ["26 years", { years: 26 }],
  ["10-year rush", { years: 10 }],
];

const CONTROLS: { key: keyof Params; label: string; min: number; max: number; step: number; show: (v: number) => string }[] = [
  { key: "speed", label: "Loaded sledge speed", min: 0.1, max: 1, step: 0.005, show: v => `${v.toFixed(2)} m/s` },
  { key: "hours", label: "Working day", min: 6, max: 14, step: 1, show: v => `${v} hours` },
  { key: "ramps", label: "Ramps", min: 1, max: 6, step: 1, show: v => `${v}` },
  { key: "years", label: "Years to finish", min: 5, max: 40, step: 1, show: v => `${v} years` },
  { key: "team", label: "People pulling each block", min: 10, max: 40, step: 1, show: v => `${v}` },
  { key: "support", label: "Helpers for each builder", min: 0.5, max: 5, step: 0.1, show: v => v.toFixed(1) },
];

const PIXIE_FOOT_X = 101 / 208, FIGURE = 100, SLOTS = HERODOTUS / FIGURE, BUILD_S = 16;
const nf = (v: number, d = 0) => v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
const near = (v: number, to: number) => nf(Math.round(v / to) * to);
const every = (min: number) => (min < 1 ? `${nf(min * 60)} sec` : `${nf(min, 1)} min`);

export default function GreatPyramid() {
  const [p, setP] = useState<Params>(DEFAULTS);
  const [built, setBuilt] = useState(0.8);       // fraction of the stone in place
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const r = useMemo(() => run(p), [p]);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const live = useRef({ p, r, built, playing });
  live.current = { p, r, built, playing };
  const redraw = useRef<() => void>(() => {});
  const wake = useRef<() => void>(() => {});

  const h = heightAt(built), done = built >= 1;
  const change = (patch: Partial<Params>) => { setP(old => ({ ...old, ...patch })); setCopied(false); };

  useEffect(() => { redraw.current(); }, [p, built]);

  useEffect(() => {
    const cv = cvRef.current!, cx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let W = 0, H = 0, dpr = 1, raf = 0, last = 0, walk = 0, visible = true;
    const img = new Image();
    img.onload = () => draw();
    img.src = "/sims/money-stack/pixie.png";

    function draw() {
      if (!W) return;
      const { p, r, built } = live.current, h = heightAt(built);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = W < 480 ? 40 : 50, rows = SLOTS / cols;
      const cell = (W - 24) / cols, rowH = Math.min(cell, 9.5), crowdH = rows * rowH + 46;
      const ground = H - crowdH;
      const sky = cx.createLinearGradient(0, 0, 0, ground);
      sky.addColorStop(0, "#7cc0e6"); sky.addColorStop(1, "#fbe3b4");
      cx.fillStyle = sky; cx.fillRect(0, 0, W, ground);
      cx.fillStyle = "#e9c98a"; cx.fillRect(0, ground, W, H - ground);
      cx.fillStyle = "#d3ad69"; cx.fillRect(0, ground, W, 3);

      // the pyramid and ramp, side on and to scale (people and sledges are drawn bigger)
      const ph = Math.min(108, ground * 0.42), pw = ph * img.naturalWidth / (img.naturalHeight || 1);
      const s = Math.min((W * 0.6) / BASE, (ground - ph - 14) / HEIGHT);
      const right = W - 14, left = right - BASE * s, mid = (left + right) / 2;
      const inset = (h / HEIGHT) * (BASE / 2) * s, top = ground - h * s;
      cx.setLineDash([5, 5]); cx.strokeStyle = "rgba(60,40,20,.4)"; cx.lineWidth = 1.5;
      cx.beginPath(); cx.moveTo(left, ground); cx.lineTo(mid, ground - HEIGHT * s); cx.lineTo(right, ground); cx.stroke(); cx.setLineDash([]);

      const rampX = left + inset, y = (x: number) => Math.min(ground, top + (rampX - x) * GRADE);
      if (built < 1) {
        cx.fillStyle = "#b98a55"; cx.beginPath(); cx.moveTo(rampX, top); cx.lineTo(0, y(0)); cx.lineTo(0, ground); cx.lineTo(rampX, ground); cx.fill();
      }
      cx.fillStyle = "#f3e6c6"; cx.beginPath(); cx.moveTo(left, ground); cx.lineTo(rampX, top); cx.lineTo(right - inset, top); cx.lineTo(right, ground); cx.fill();
      cx.save(); cx.clip();
      cx.strokeStyle = "rgba(150,115,65,.45)"; cx.lineWidth = 1;
      for (let k = ground - 7; k > top; k -= 7) { cx.beginPath(); cx.moveTo(left, k); cx.lineTo(right, k); cx.stroke(); }
      cx.restore();

      // sledges: spaced by how fast blocks are needed; nose to tail when the ramp can't cope
      if (built < 1) {
        const perRamp = r.perHour / p.ramps, gapM = r.jam ? SPACING * 0.62 : p.speed * 3600 / perRamp;
        const gap = Math.max(24, gapM * s);
        for (let lane = Math.min(p.ramps, 6) - 1; lane >= 0; lane--) {
          const off = ((walk * s * p.speed * (r.jam ? r.capacity / r.perHour : 1) + lane * gap * 0.37) % gap);
          for (let x = off - gap; x < rampX - 4; x += gap) {
            const yy = y(x) - lane * 11;
            cx.fillStyle = "#6d4526"; cx.fillRect(x - 6, yy - 2, 12, 2);
            cx.fillStyle = r.jam ? "#ffb3a0" : "#fff8e4"; cx.fillRect(x - 5, yy - 9, 9, 7);
            cx.strokeStyle = "#5a3a20"; cx.lineWidth = 1; cx.strokeRect(x - 5, yy - 9, 9, 7);
            cx.fillStyle = JOBS[0].color;
            for (let k = 0; k < 3; k++) if (x + 8 + k * 4 < rampX) cx.fillRect(x + 7 + k * 4, yy - 7, 2.6, 7);
          }
        }
      }
      if (img.complete && img.naturalWidth) cx.drawImage(img, mid - pw * PIXIE_FOOT_X, top - ph + 2, pw, ph);

      cx.textBaseline = "top"; cx.textAlign = "left"; cx.fillStyle = "#3a2714"; cx.font = "800 14px system-ui, sans-serif";
      cx.fillText(built >= 1 ? `Finished: ${nf(HEIGHT)} m tall` : `Year ${Math.max(1, Math.ceil(built * p.years))} · ${nf(h)} m tall`, 12, 12);
      if (r.jam && built < 1) { cx.fillStyle = "#b3261e"; cx.fillText("Traffic jam!", 12, 31); }

      // the plateau: one figure per 100 people, filled up to Herodotus's 100,000
      cx.fillStyle = "#3a2714"; cx.font = "700 12px system-ui, sans-serif";
      cx.fillText(W < 480 ? "1 figure = 100 people. Pale = Herodotus." : "1 figure = 100 people. Pale figures: Herodotus's 100,000.", 12, ground + 12);
      const ends: number[] = []; let acc = 0;
      for (const j of JOBS) ends.push(acc += r[j.key] / FIGURE);
      const y0 = ground + 34, fw = Math.min(4.4, cell * 0.5), fh = rowH * 0.78;
      for (let i = 0; i < SLOTS; i++) {
        const c = Math.floor(i / rows), row = i % rows;      // fill column by column, so each job is a block
        const x = 12 + c * cell + cell / 2, yy = y0 + row * rowH;
        const j = ends.findIndex(e => i < Math.round(e));
        cx.fillStyle = j < 0 ? "rgba(120,85,40,.2)" : JOBS[j].color;
        cx.beginPath(); cx.arc(x, yy + fw * 0.36, fw * 0.42, 0, 7); cx.fill();
        cx.fillRect(x - fw / 2, yy + fw * 0.8, fw, Math.max(1, fh - fw * 0.8));
      }
    }
    redraw.current = draw;

    function frame(now: number) {
      raf = 0;
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!reduce.matches) walk += dt * 60;                    // sledges run at 60x real time
      if (live.current.playing) setBuilt(b => { const n = Math.min(1, b + dt / BUILD_S); if (n >= 1) setPlaying(false); return n; });
      draw(); start();
    }
    const start = () => {
      if (raf || !visible) return;
      if (reduce.matches && !live.current.playing) return;
      raf = requestAnimationFrame(frame);
    };
    wake.current = () => { last = performance.now(); start(); };
    const ro = new ResizeObserver(() => {
      const b = cv.getBoundingClientRect(); dpr = window.devicePixelRatio || 1;
      W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr; draw();
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake.current(); else { cancelAnimationFrame(raf); raf = 0; }
    });
    io.observe(cv);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); raf = 0; visible = false; };
  }, []);

  function togglePlay() {
    if (playing) return setPlaying(false);
    if (done) setBuilt(0);
    live.current.playing = true; setPlaying(true); wake.current();
  }
  async function copyTotal() {
    const text = `My Great Pyramid took ${near(r.total, 100)} people, and 1 in ${r.oneIn} was dragging stones. ` +
      `(${p.years} years, ${p.hours}-hour days, sledges at ${p.speed.toFixed(2)} m/s, ${p.ramps} ramp${p.ramps > 1 ? "s" : ""}, ` +
      `${p.team} per block, ${p.support.toFixed(1)} helpers per builder) https://creategameswithai.com/pyramid`;
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); }
  }

  const max = Math.max(...JOBS.map(j => r[j.key]));
  const isPreset = (v: Partial<Params>) => { const t = { ...DEFAULTS, ...v }; return CONTROLS.every(c => Math.abs(t[c.key] - p[c.key]) < 1e-6); };

  return (
    <div className="wrap sim">
      <style>{`
        .gp-jobs{display:grid;gap:6px}
        .gp-job{display:grid;grid-template-columns:8.6em minmax(0,1fr) 4em;gap:8px;align-items:center;font-weight:700;font-size:15px}
        .gp-job i{display:block;height:14px;border-radius:5px;min-width:3px}
        .gp-job b{text-align:right}
        .gp-ctl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 18px}
        .gp-ctl label{display:flex;justify-content:space-between;gap:8px;align-items:baseline}
        .gp-ctl b{color:var(--ink);white-space:nowrap}
        .gp-ctl input[type=range]{height:36px}
        .gp-jam{background:light-dark(#ffd9d0,#4a1f1a)!important}
        .ms .scene.gp-scene{min-height:0;height:min(640px,calc(100vh - 32px));align-self:start;position:sticky;top:16px;background:#e9c98a}
        @media(max-width:820px){.ms .scene.gp-scene{position:relative;top:0;height:520px}}
        @media(max-width:480px){.gp-ctl{grid-template-columns:minmax(0,1fr)}.ms .scene.gp-scene{height:470px}}
      `}</style>
      <div className="panel">
        <div>
          <div className="lab">People at work on the pyramid</div>
          <div className="bal" id="gp-total">{near(r.total, 100)}</div>
        </div>
        <div className="stats">
          <div><span className="lab">Dragging stones</span><b id="gp-onein">1 in {r.oneIn}</b></div>
          <div><span className="lab">One block every</span><b id="gp-every">{every(r.minutes)}</b></div>
          <div><span className="lab">Water a day</span><b id="gp-water">{nf(r.waterT)} tonnes</b></div>
        </div>
        <div className="gp-jobs" id="gp-jobs">
          {JOBS.map(j => (
            <div className="gp-job" key={j.key}>
              <span>{j.name}</span>
              <i style={{ width: `${(r[j.key] / max) * 100}%`, background: j.color }} />
              <b>{near(r[j.key], 10)}</b>
            </div>
          ))}
        </div>
        <div className={`next${r.jam ? " gp-jam" : ""}`} id="gp-ramp" aria-live="polite">
          {r.jam
            ? <>Traffic jam! You need {nf(r.perHour)} sledges an hour, but {p.ramps === 1 ? "one ramp carries" : `${p.ramps} ramps carry`} {nf(Math.floor(r.capacity))}. {r.rampsNeeded <= 6 ? <>Use <span>{r.rampsNeeded} ramps</span>, or the job takes</> : <>The job would take</>} {nf(r.realYears)} years.</>
            : <>The ramp copes: {nf(r.perHour)} sledges an hour needed, <span>{nf(Math.floor(r.capacity))} possible</span>.</>}
        </div>

        <div>
          <div className="lab" id="gp-pre-lab">Try a version</div>
          <div className="row" role="group" aria-labelledby="gp-pre-lab" style={{ marginTop: 6 }}>
            {PRESETS.map(([name, v]) => (
              <button key={name} type="button" aria-pressed={isPreset(v)} onClick={() => { setP({ ...DEFAULTS, ...v }); setCopied(false); }}>{name}</button>
            ))}
          </div>
        </div>
        <div className="gp-ctl">
          {CONTROLS.map(c => (
            <div key={c.key}>
              <label className="lab" htmlFor={`gp-${c.key}`}>{c.label}<b>{c.show(p[c.key])}</b></label>
              <input type="range" id={`gp-${c.key}`} min={c.min} max={c.max} step={c.step} value={p[c.key]}
                aria-valuetext={c.show(p[c.key])} onChange={e => change({ [c.key]: +e.target.value })} />
            </div>
          ))}
        </div>
        <div>
          <label className="lab" htmlFor="gp-built">
            Stone in place: {nf(built * 100)}%. {done ? "The job is done." : `About ${near(haulersAt(p, h), 10)} people pulling at this point.`}
          </label>
          <input type="range" id="gp-built" min={0} max={1} step={0.01} value={built}
            aria-valuetext={`${nf(built * 100)} percent, ${nf(h)} metres tall`} onChange={e => { setPlaying(false); setBuilt(+e.target.value); }} />
          <div className="row">
            <button type="button" className="play" id="gp-play" onClick={togglePlay}>{playing ? "Pause" : done ? "Build it again" : "Build it"}</button>
            <button type="button" id="gp-copy" onClick={copyTotal}>{copied ? "Copied" : "Copy my total"}</button>
          </div>
        </div>
        <p className="note">&ldquo;Everyone else&rdquo; is boat crews, toolmakers, bakers, brewers, water carriers and more. It&apos;s the biggest guess here, so change it with &ldquo;Helpers for each builder&rdquo;.</p>
      </div>

      <div className="scene gp-scene" role="img" aria-label="The Great Pyramid being built, with sledges moving up a ramp and Pixie the cat on top. Below, coloured figures show your workforce against the 100,000 people Herodotus claimed.">
        <canvas ref={cvRef} id="gp-cv" />
      </div>
    </div>
  );
}
