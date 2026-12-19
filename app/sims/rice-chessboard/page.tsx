import { titleFont as title, bodyFont as body } from "../fonts";
import RiceChessboard from "./RiceChessboard";
import { SimCta, SimFaq, SimJsonLd, SimNav, SimVideo, SimWatchLine } from "../SimPage";
import SimShare from "../SimShare";
import { simMetadata } from "../sims";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "Rice on a Chessboard" YouTube video. Shares the money-stack styles and art.

export const metadata = simMetadata("rice-chessboard");

export default function RiceChessboardPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <SimJsonLd slug="rice-chessboard" />
      <header className="band">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="kick"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} />Ask Pixie · the rice on a chessboard simulator</div>
          <h1>One grain of rice, doubled on every square. How far does it go?</h1>
          <p className="lede">Put one grain on the first square of a chessboard and double it on every square after. Step across the board, or let it auto-double, and lay each square&apos;s grains end to end past the Eiffel Tower, the Moon, the Sun and the nearest star.</p>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 12 }}>
        <RiceChessboard />
      </section>

      <SimVideo slug="rice-chessboard" />

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>The world&apos;s rice vs the board</h2>
          <p className="lede" style={{ marginBottom: 18 }}>Weight of rice. Each bar is drawn to scale.</p>
          <div className="cmp">
            <div className="grp">
              <div className="bar"><span>1 year&apos;s harvest</span><div className="trk"><i style={{ width: "0.24%" }} /><em>550 million tonnes</em></div></div>
              <div className="bar"><span>Square 60</span><div className="trk"><i style={{ width: "6.25%" }} /><em>14.4 billion tonnes</em></div></div>
              <div className="bar"><span>Square 64</span><div className="trk"><i style={{ width: "100%" }} /></div></div>
              <div className="big">230.6 billion tonnes</div>
            </div>
          </div>
          <p className="lede">Every square holds one more grain than all the squares before it put together, so the first half of the board is only about 107 tonnes. The second half is where everything happens: square 56 alone holds more rice than the world grows in a year, and the whole board comes to about 461 billion tonnes, roughly 840 years of the world&apos;s rice. The king could never pay.</p>
        </div>
      </section>

      <SimFaq slug="rice-chessboard" />
      <SimShare slug="rice-chessboard" />
      <SimNav slug="rice-chessboard" />
      <SimCta slug="rice-chessboard" />

      <footer className="band">
        <div className="wrap">
          <SimWatchLine slug="rice-chessboard" />
          <p>Assumptions: square 1 holds one grain and every square doubles the one before, so square n holds 2^(n−1) grains and the board holds 2^64 − 1. A grain of long-grain white rice is about 7 mm long and weighs about 25 mg (reference figures range from 20 to 30 mg). World rice production: about 550 million tonnes a year, milled (FAO Food Outlook, 2024/25). Distances are approximate: Moon 384,400 km (average), Sun 149.6 million km, nearest star (Proxima Centauri) 4.25 light-years. The legend was first written down by Ibn Khallikan in 1256; older versions use wheat.</p>
        </div>
      </footer>
    </div>
  );
}
