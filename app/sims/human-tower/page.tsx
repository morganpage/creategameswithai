import { titleFont as title, bodyFont as body } from "../fonts";
import HumanTower from "./HumanTower";
import { SimCta, SimFaq, SimJsonLd, SimNav, SimVideo, SimWatchLine } from "../SimPage";
import SimShare from "../SimShare";
import { simMetadata } from "../sims";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "everyone on each other's shoulders" YouTube video. Shares the money-stack styles and art.

export const metadata = simMetadata("human-tower");

export default function HumanTowerPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <SimJsonLd slug="human-tower" />
      <header className="band">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="kick"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} />Ask Pixie · the human tower simulator</div>
          <h1>How high would all of us reach?</h1>
          <p className="lede">Everyone stands on the shoulders of the person below, and each person adds about 1.4 metres. Add people, or let it auto-build, and watch the tower pass Big Ben, space, the Moon and the Sun.</p>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 12 }}>
        <HumanTower />
      </section>

      <SimVideo slug="human-tower" />

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>Three ways to reach the Moon</h2>
          <p className="lede" style={{ marginBottom: 18 }}>Every Ask Pixie tower so far, and what it takes to get 384,400 km up.</p>
          <div className="stats" style={{ marginBottom: 18 }}>
            <div><span className="lab">Stacking $1 bills, one a second</span><b>about 112,000 years</b></div>
            <div><span className="lab">Folding one sheet of paper</span><b>42 folds</b></div>
            <div><span className="lab">People on each other&apos;s shoulders</span><b>275 million people</b></div>
          </div>
          <p className="lede">The catch: the person at the bottom of the full tower would carry about 412 million tonnes, and real human towers, the castells of Catalonia, top out at about ten levels. Squeeze the empty space out of every atom and all 8.2 billion of us would fit in a cube about 1.2 cm across. All 8.24 billion people alive, stacked at 1.4 metres each, would reach about 11.5 million km. Everyone who ever lived, about 117 billion people, would reach about 164 million km, past the Sun.</p>
        </div>
      </section>

      <SimFaq slug="human-tower" />
      <SimShare slug="human-tower" />
      <SimNav slug="human-tower" />
      <SimCta slug="human-tower" />

      <footer className="band">
        <div className="wrap">
          <SimWatchLine slug="human-tower" />
          <p>Assumptions: each person adds 1.4 m, about an average adult&apos;s shoulder height (change it above); 50 kg per person on average across all ages (Our World in Data&apos;s assumption). People: 8.24 billion alive (PRB 2026 World Population Data Sheet), about 117 billion ever born (PRB estimate). Distances are approximate: Moon 384,400 km (average), Venus 38 million km and Mars 54.6 million km at their closest, Sun 149.6 million km.</p>
        </div>
      </footer>
    </div>
  );
}
