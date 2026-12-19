import { titleFont as title, bodyFont as body } from "../fonts";
import MoneyStack from "./MoneyStack";
import { SimCta, SimFaq, SimJsonLd, SimNav, SimVideo, SimWatchLine } from "../SimPage";
import SimShare from "../SimShare";
import { simMetadata } from "../sims";
import "./money-stack.css";

// Companion page for the Ask Pixie "$1 every second" YouTube video.

export const metadata = simMetadata("money-stack");

export default function MoneyStackPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <SimJsonLd slug="money-stack" />
      <header className="band">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="kick"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} />Ask Pixie · the money stack simulator</div>
          <h1>How tall is your money?</h1>
          <p className="lede">One dollar lands every second, as a paper bill on a stack. Press play, drag time, or change the rate, and watch the stack pass houses, mountains, space, the Moon and the planets.</p>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 12 }}>
        <MoneyStack />
      </section>

      <SimVideo slug="money-stack" />

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>A billion is not a slightly bigger million</h2>
          <p className="lede" style={{ marginBottom: 18 }}>Counted in seconds, at one dollar a second. Each bar is drawn to scale against the one below it.</p>
          <div className="cmp">
            <div className="grp">
              <div className="bar"><span>Million</span><div className="trk"><i style={{ width: "0.1%" }} /><em>11.6 days</em></div></div>
              <div className="bar"><span>Billion</span><div className="trk"><i style={{ width: "100%" }} /></div></div>
              <div className="big">31 years, 8 months</div>
            </div>
            <div className="grp">
              <div className="bar"><span>Billion</span><div className="trk"><i style={{ width: "0.1%" }} /><em>31.7 years</em></div></div>
              <div className="bar"><span>Trillion</span><div className="trk"><i style={{ width: "100%" }} /></div></div>
              <div className="big">about 31,700 years</div>
            </div>
          </div>
          <p className="lede">An 80-year life is about 2.5 billion seconds. Even starting at birth, a dollar a second ends a life at roughly $2.5 billion.</p>
        </div>
      </section>

      <SimFaq slug="money-stack" />
      <SimShare slug="money-stack" />
      <SimNav slug="money-stack" />
      <SimCta slug="money-stack" />

      <footer className="band">
        <div className="wrap">
          <SimWatchLine slug="money-stack" />
          <p>Assumptions: one bill = 0.109 mm and 1 g. Landmark heights and distances are approximate: Elizabeth Tower 96 m, Eiffel Tower 330 m, Burj Khalifa 828 m, Everest 8,849 m, airliner cruise about 11 km, edge of space (Kármán line) 100 km, ISS about 400 km, GPS orbit about 20,200 km, geostationary orbit 35,786 km, Moon about 384,400 km (average); James Webb Space Telescope about 1.5 million km; closest approaches of Venus about 38 million km, Mars about 54.6 million km, Jupiter about 588 million km and Saturn about 1.2 billion km; Sun about 149.6 million km; Pluto about 5.9 billion km (average); Voyager 1 about 25.9 billion km (one light-day, reached in late 2026).</p>
        </div>
      </footer>
    </div>
  );
}
