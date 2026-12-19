import type { Metadata } from "next";
import Link from "next/link";
import { titleFont as title, bodyFont as body } from "./fonts";
import { SIMS, simPath } from "./sims";
import "./money-stack/money-stack.css";
import "./sims-index.css";

// Index of every Ask Pixie simulator. Ask Pixie's social bios link here.

const TITLE = "Ask Pixie Simulators: Play With Big Numbers";
const DESCRIPTION = "Interactive simulators from the Ask Pixie videos. Stack a dollar every second, fold paper to the Moon, and see how big the numbers really get.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sims" },
  openGraph: { type: "website", url: "/sims", title: TITLE, description: DESCRIPTION, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

const SKOOL = "https://www.skool.com/ai-craft/about";

export default function SimsIndexPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <header className="band">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="kick"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} />Ask Pixie · the simulators</div>
          <h1>Play with big numbers</h1>
          <p className="lede">Every Ask Pixie video comes with a simulator. Pick one, press play, and see how big the numbers really get.</p>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 12 }}>
        <div className="wrap grid">
          {SIMS.map((s) => (
            <Link key={s.slug} href={simPath(s)} className="card">
              {s.thumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.thumb} alt={s.thumbAlt} width={640} height={360} loading="lazy" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <div className="ph"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} /></div>
              )}
              <div className="body">
                <h2>{s.title}</h2>
                <p>{s.hook}</p>
                <span className="go">Play the sim →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="band cta">
        <div className="wrap">
          <a href={SKOOL} className="plausible-event-name=Join+Skool plausible-event-position=sims-index-banner" aria-label="Create Games With AI community">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sims/money-stack/banner.jpg" alt="Create Games With AI: master AI game development, publish games and earn" width={1084} height={576} />
          </a>
          <div>
            <h2>Build sims like these with AI</h2>
            <p className="lede">Every simulator here was made with AI. Create Games With AI is a community for making games and interactive sims like them, from first idea to published game.</p>
            <a className="btn plausible-event-name=Join+Skool plausible-event-position=sims-index-button" href={SKOOL}>Join Create Games With AI</a>
          </div>
        </div>
      </section>

      <footer className="band">
        <div className="wrap">
          <p>Watch the videos: <a href="https://www.youtube.com/@AskPixie">Ask Pixie on YouTube</a>. More from <a href="/">Create Games with AI</a>.</p>
        </div>
      </footer>
    </div>
  );
}
