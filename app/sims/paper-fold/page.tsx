import { titleFont as title, bodyFont as body } from "../fonts";
import PaperFold from "./PaperFold";
import { SimCta, SimFaq, SimJsonLd, SimNav, SimVideo, SimWatchLine } from "../SimPage";
import SimShare from "../SimShare";
import { simMetadata } from "../sims";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "fold paper 42 times" YouTube video. Shares the money-stack styles and art.

export const metadata = simMetadata("paper-fold");

export default function PaperFoldPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <SimJsonLd slug="paper-fold" />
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

      <SimVideo slug="paper-fold" />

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
          <p className="lede">Real paper gives up fast: most people manage about 7 folds. Britney Gallivan was the first to reach 12, in 2002, with a strip about 1.2 km long; a school team later managed 13 with about 16 km of toilet paper.</p>
        </div>
      </section>

      <SimFaq slug="paper-fold" />
      <SimShare slug="paper-fold" />
      <SimNav slug="paper-fold" />
      <SimCta slug="paper-fold" />

      <footer className="band">
        <div className="wrap">
          <SimWatchLine slug="paper-fold" />
          <p>Assumptions: printer paper 0.1 mm thick (change it above); footprint assumes an A4 sheet halved each fold; strip length uses Britney Gallivan&apos;s single-direction folding formula. Distances are approximate: Moon 384,400 km (average), Sun 149.6 million km, nearest star (Proxima Centauri) 4.25 light-years, Milky Way about 100,000 light-years across, Andromeda about 2.5 million light-years, observable universe about 93 billion light-years across.</p>
        </div>
      </footer>
    </div>
  );
}
