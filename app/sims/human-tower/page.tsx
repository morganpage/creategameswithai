import type { Metadata } from "next";
import { titleFont as title, bodyFont as body } from "../fonts";
import HumanTower from "./HumanTower";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "everyone on each other's shoulders" YouTube video. Shares the money-stack styles and art.

const TITLE = "Human Tower: What If Everyone Stood on Each Other's Shoulders?";
const DESCRIPTION = "Stack people on each other's shoulders and watch the tower pass Big Ben, space and the Moon. See how high all 8.2 billion of us would reach, and why everyone who ever lived passes the Sun.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sims/human-tower" },
  openGraph: { type: "website", url: "/sims/human-tower", title: TITLE, description: DESCRIPTION, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

const SKOOL = "https://www.skool.com/ai-craft/about";

export default function HumanTowerPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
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

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>Three ways to reach the Moon</h2>
          <p className="lede" style={{ marginBottom: 18 }}>Every Ask Pixie tower so far, and what it takes to get 384,400 km up.</p>
          <div className="stats" style={{ marginBottom: 18 }}>
            <div><span className="lab">Stacking $1 bills, one a second</span><b>about 112,000 years</b></div>
            <div><span className="lab">Folding one sheet of paper</span><b>42 folds</b></div>
            <div><span className="lab">People on each other&apos;s shoulders</span><b>275 million people</b></div>
          </div>
          <p className="lede">The catch: the person at the bottom of the full tower would carry about 412 million tonnes, and real human towers, the castells of Catalonia, top out at about ten levels. Squeeze the empty space out of every atom and all 8.2 billion of us would fit in a cube about 1.2 cm across. <a href="/sims/paper-fold" style={{ color: "inherit" }}>Try the paper folding sim</a> or <a href="/sims/money-stack" style={{ color: "inherit" }}>the $1-a-second stack</a> too.</p>
        </div>
      </section>

      <section className="band cta">
        <div className="wrap">
          <a href={SKOOL} className="plausible-event-name=Join+Skool plausible-event-position=human-tower-banner" aria-label="Create Games With AI community">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sims/money-stack/banner.jpg" alt="Create Games With AI: master AI game development, publish games and earn" width={1084} height={576} />
          </a>
          <div>
            <h2>Build sims like this with AI</h2>
            <p className="lede">This simulator was made with AI. Create Games With AI is a community for making games and interactive sims like it, from first idea to published game.</p>
            <a className="btn plausible-event-name=Join+Skool plausible-event-position=human-tower-button" href={SKOOL}>Join Create Games With AI</a>
          </div>
        </div>
      </section>

      <footer className="band">
        <div className="wrap">
          <p>Watch the video: <a href="https://www.youtube.com/@AskPixie">Ask Pixie on YouTube</a>. More from <a href="/">Create Games with AI</a>.</p>
          <p>Assumptions: each person adds 1.4 m, about an average adult&apos;s shoulder height (change it above); 50 kg per person on average across all ages (Our World in Data&apos;s assumption). People: 8.24 billion alive (PRB 2026 World Population Data Sheet), about 117 billion ever born (PRB estimate). Distances are approximate: Moon 384,400 km (average), Venus 38 million km and Mars 54.6 million km at their closest, Sun 149.6 million km.</p>
        </div>
      </footer>
    </div>
  );
}
