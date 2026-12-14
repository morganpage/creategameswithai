import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import PaperFold from "./PaperFold";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "fold paper 42 times" YouTube video. Shares the money-stack styles and art.
const title = Fredoka({ subsets: ["latin"], weight: ["500", "600"], variable: "--ms-title" });
const body = Nunito({ subsets: ["latin"], weight: ["400", "700", "800"], variable: "--ms-body" });

const TITLE = "Fold Paper 42 Times: The Paper Folding Simulator";
const DESCRIPTION = "Fold one sheet of paper again and again and watch it pass a skyscraper, space, the Moon and the Sun. See why 42 folds reach the Moon, and why real paper stops at about 7.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sims/paper-fold" },
  openGraph: { type: "website", url: "/sims/paper-fold", title: TITLE, description: DESCRIPTION, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

const SKOOL = "https://www.skool.com/ai-craft/about";

export default function PaperFoldPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <header className="band">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="kick"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} />Ask Pixie · the paper folding simulator</div>
          <h1>How far does folded paper go?</h1>
          <p className="lede">Every fold doubles the thickness. Fold one sheet of printer paper, or let it auto-fold, and watch it pass a skyscraper, space, the Moon and the Sun.</p>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 12 }}>
        <PaperFold />
      </section>

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>Doubling versus adding</h2>
          <p className="lede" style={{ marginBottom: 18 }}>Time to build a tower to the Moon. Each bar is drawn to scale against the one below it.</p>
          <div className="cmp">
            <div className="grp">
              <div className="bar"><span>Folding, once a second</span><div className="trk"><i style={{ width: "0.1%" }} /><em>42 seconds</em></div></div>
              <div className="bar"><span>Stacking $1 a second</span><div className="trk"><i style={{ width: "100%" }} /></div></div>
              <div className="big">about 112,000 years</div>
            </div>
          </div>
          <p className="lede">Real paper gives up fast: most people manage about 7 folds. Britney Gallivan was the first to reach 12, in 2002, with a strip about 1.2 km long; a school team later managed 13 with about 16 km of toilet paper. <a href="/sims/money-stack" style={{ color: "inherit" }}>Try the $1-a-second stack</a> too.</p>
        </div>
      </section>

      <section className="band cta">
        <div className="wrap">
          <a href={SKOOL} className="plausible-event-name=Join+Skool plausible-event-position=paper-fold-banner" aria-label="Create Games With AI community">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sims/money-stack/banner.jpg" alt="Create Games With AI: master AI game development, publish games and earn" width={1084} height={576} />
          </a>
          <div>
            <h2>Build sims like this with AI</h2>
            <p className="lede">This simulator was made with AI. Create Games With AI is a community for making games and interactive sims like it, from first idea to published game.</p>
            <a className="btn plausible-event-name=Join+Skool plausible-event-position=paper-fold-button" href={SKOOL}>Join Create Games With AI</a>
          </div>
        </div>
      </section>

      <footer className="band">
        <div className="wrap">
          <p>Watch the video: <a href="https://www.youtube.com/@AskPixie">Ask Pixie on YouTube</a>. More from <a href="/">Create Games with AI</a>.</p>
          <p>Assumptions: printer paper 0.1 mm thick (change it above); footprint assumes an A4 sheet halved each fold; strip length uses Britney Gallivan&apos;s single-direction folding formula. Distances are approximate: Moon 384,400 km (average), Sun 149.6 million km, nearest star (Proxima Centauri) 4.25 light-years, Milky Way about 100,000 light-years across, Andromeda about 2.5 million light-years, observable universe about 93 billion light-years across.</p>
        </div>
      </footer>
    </div>
  );
}
