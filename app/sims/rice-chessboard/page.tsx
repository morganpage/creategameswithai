import type { Metadata } from "next";
import { titleFont as title, bodyFont as body } from "../fonts";
import RiceChessboard from "./RiceChessboard";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "Rice on a Chessboard" YouTube video. Shares the money-stack styles and art.

const TITLE = "Rice on a Chessboard: The Grain Doubling Simulator";
const DESCRIPTION = "One grain of rice on the first square, doubled on every square. Fill the chessboard yourself and watch the line of rice pass the Eiffel Tower, the Moon, the Sun and the nearest star.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sims/rice-chessboard" },
  openGraph: { type: "website", url: "/sims/rice-chessboard", title: TITLE, description: DESCRIPTION, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

const SKOOL = "https://www.skool.com/ai-craft/about";

export default function RiceChessboardPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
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
          <p className="lede">Every square holds one more grain than all the squares before it put together, so the first half of the board is only about 107 tonnes. The second half is where everything happens: square 56 alone holds more rice than the world grows in a year, and the whole board comes to about 461 billion tonnes, roughly 840 years of the world&apos;s rice. The king could never pay. <a href="/sims/penny-double" style={{ color: "inherit" }}>Double a penny every day</a> for the same doubling with money.</p>
        </div>
      </section>

      <section className="band cta">
        <div className="wrap">
          <a href={SKOOL} className="plausible-event-name=Join+Skool plausible-event-position=rice-chessboard-banner" aria-label="Create Games With AI community">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sims/money-stack/banner.jpg" alt="Create Games With AI: master AI game development, publish games and earn" width={1084} height={576} />
          </a>
          <div>
            <h2>Build sims like this with AI</h2>
            <p className="lede">This simulator was made with AI. Create Games With AI is a community for making games and interactive sims like it, from first idea to published game.</p>
            <a className="btn plausible-event-name=Join+Skool plausible-event-position=rice-chessboard-button" href={SKOOL}>Join Create Games With AI</a>
          </div>
        </div>
      </section>

      <footer className="band">
        <div className="wrap">
          <p>Watch the video: <a href="https://www.youtube.com/@AskPixie">Ask Pixie on YouTube</a>. More from <a href="/">Create Games with AI</a>.</p>
          <p>Assumptions: square 1 holds one grain and every square doubles the one before, so square n holds 2^(n−1) grains and the board holds 2^64 − 1. A grain of long-grain white rice is about 7 mm long and weighs about 25 mg (reference figures range from 20 to 30 mg). World rice production: about 550 million tonnes a year, milled (FAO Food Outlook, 2024/25). Distances are approximate: Moon 384,400 km (average), Sun 149.6 million km, nearest star (Proxima Centauri) 4.25 light-years. The legend was first written down by Ibn Khallikan in 1256; older versions use wheat.</p>
        </div>
      </footer>
    </div>
  );
}
