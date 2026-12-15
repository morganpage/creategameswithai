import type { Metadata } from "next";
import { titleFont as title, bodyFont as body } from "../fonts";
import PennyDouble from "./PennyDouble";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "a penny doubled every day" YouTube video. Shares the money-stack styles and art.

const TITLE = "A Penny Doubled Every Day: The Penny Doubling Simulator";
const DESCRIPTION = "$1 million now, or a penny doubled every day for 30 days? Double the penny yourself and watch the stack pass Big Ben, space, the Moon and the Sun.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sims/penny-double" },
  openGraph: { type: "website", url: "/sims/penny-double", title: TITLE, description: DESCRIPTION, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

const SKOOL = "https://www.skool.com/ai-craft/about";

export default function PennyDoublePage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <header className="band">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="kick"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} />Ask Pixie · the penny doubling simulator</div>
          <h1>$1 million now, or a penny doubled every day?</h1>
          <p className="lede">Start with one penny and double the pile every day. Step through the month, or let it auto-double, and watch the stack pass Big Ben, space, the Moon and the Sun.</p>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 12 }}>
        <PennyDouble />
      </section>

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>The million vs the penny</h2>
          <p className="lede" style={{ marginBottom: 18 }}>Money after 30 days. Each bar is drawn to scale.</p>
          <div className="cmp">
            <div className="grp">
              <div className="bar"><span>$1 million now</span><div className="trk"><i style={{ width: "9.3%" }} /><em>$1,000,000</em></div></div>
              <div className="bar"><span>Penny, day 30</span><div className="trk"><i style={{ width: "50%" }} /><em>$5,368,709.12</em></div></div>
              <div className="bar"><span>Penny, day 31</span><div className="trk"><i style={{ width: "100%" }} /></div></div>
              <div className="big">$10,737,418.24</div>
            </div>
          </div>
          <p className="lede">Every day adds as much as everything before it, so the penny spends almost four weeks losing: on day 20 the million is still ahead by $994,757. It passes the million on day 28. You could never be paid this way, though. By day 39 you would need about 275 billion pennies, more than the roughly 250 billion thought to be left in the US, and the US Mint struck its last penny in November 2025. <a href="/sims/paper-fold" style={{ color: "inherit" }}>Fold paper to the Moon</a> for the same doubling in 42 steps.</p>
        </div>
      </section>

      <section className="band cta">
        <div className="wrap">
          <a href={SKOOL} className="plausible-event-name=Join+Skool plausible-event-position=penny-double-banner" aria-label="Create Games With AI community">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sims/money-stack/banner.jpg" alt="Create Games With AI: master AI game development, publish games and earn" width={1084} height={576} />
          </a>
          <div>
            <h2>Build sims like this with AI</h2>
            <p className="lede">This simulator was made with AI. Create Games With AI is a community for making games and interactive sims like it, from first idea to published game.</p>
            <a className="btn plausible-event-name=Join+Skool plausible-event-position=penny-double-button" href={SKOOL}>Join Create Games With AI</a>
          </div>
        </div>
      </section>

      <footer className="band">
        <div className="wrap">
          <p>Watch the video: <a href="https://www.youtube.com/@AskPixie">Ask Pixie on YouTube</a>. More from <a href="/">Create Games with AI</a>.</p>
          <p>Assumptions: day 1 is one penny and the pile doubles daily, so day d holds 2^(d−1) pennies. A US cent is 1.52 mm thick and weighs 2.5 g (US Mint specifications). Pennies in circulation: about 250 billion (American Bankers Association, 2025; other estimates are near 300 billion). Distances are approximate: Moon 384,400 km (average), Sun 149.6 million km, nearest star (Proxima Centauri) 4.25 light-years.</p>
        </div>
      </footer>
    </div>
  );
}
