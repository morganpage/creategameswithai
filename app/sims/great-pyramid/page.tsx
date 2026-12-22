import { titleFont as title, bodyFont as body } from "../fonts";
import GreatPyramid from "./GreatPyramid";
import { SimCta, SimFaq, SimJsonLd, SimNav, SimVideo, SimWatchLine } from "../SimPage";
import SimShare from "../SimShare";
import { simMetadata } from "../sims";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "How Many People Built the Great Pyramid?" video. Shares the money-stack styles and art.

export const metadata = simMetadata("great-pyramid");

const ESTIMATES: [string, number, string][] = [
  ["Herodotus", 100_000, "100,000"],
  ["Smith, at the peak", 40_000, "about 40,000"],
  ["Room in the town", 20_000, "at most 20,000"],
  ["Smith, on average", 13_200, "13,200"],
  ["This simulator", 10_100, "about 10,100"],
  ["Fed by the meat", 10_000, "about 10,000"],
  ["Smil", 7_000, "under 7,000"],
];

export default function GreatPyramidPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <SimJsonLd slug="great-pyramid" />
      <header className="band">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="kick"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} />Ask Pixie · the Great Pyramid simulator</div>
          <h1>How many people did it take to build the Great Pyramid?</h1>
          <p className="lede">Herodotus said 100,000. Change the sledge speed, the working day, the ramps and the deadline, and count for yourself. Watch out for traffic jams.</p>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 12 }}>
        <GreatPyramid />
      </section>

      <SimVideo slug="great-pyramid" />

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>Everyone else&apos;s answer</h2>
          <p className="lede" style={{ marginBottom: 18 }}>People, from different kinds of evidence. Each bar is drawn to scale.</p>
          <div className="cmp">
            <div className="grp">
              {ESTIMATES.map(([name, n, label]) => (
                <div className="bar" key={name}><span>{name}</span><div className="trk"><i style={{ width: `${n / 1600}%` }} /><em>{label}</em></div></div>
              ))}
            </div>
          </div>
          <p className="lede">Vaclav Smil started from the energy needed to lift the stone. Craig B. Smith planned it like a modern building project. The town and the meat come from archaeologists digging where the builders lived. None of them gets close to Herodotus.</p>
          <p className="lede">This is a model, not proof. Nobody knows how fast the sledges moved, how long the working day was, or how often crews went home. Think we missed a job? Tell us in the comments on the video.</p>
        </div>
      </section>

      <SimFaq slug="great-pyramid" />
      <SimShare slug="great-pyramid" />
      <SimNav slug="great-pyramid" />
      <SimCta slug="great-pyramid" />

      <footer className="band">
        <div className="wrap">
          <SimWatchLine slug="great-pyramid" />
          <p>What the model assumes: 2.3 million blocks, 146.6 m high on a 230.33 m base, 300 working days a year. The quarry is 500 m away, the ramp rises 8 m in every 100, empty teams walk back at 1.2 m/s, and each trip has 15 minutes of loading, unloading and turning. Teams keep 25 m apart, and each block takes a crew of 20 about 15 minutes to place. One person cuts 0.029 m³ of stone an hour, between Smil&apos;s and Lehner&apos;s figures. Water is 10 litres a person a day. &ldquo;Dragging stones&rdquo; is the average over the whole build, and counts the teams needed to hit your deadline.</p>
          <p>The video gives ranges: 800 to 1,400 people pulling and 7,000 to 13,000 in total. This page starts in the middle, with loaded sledges at 0.3 m/s. No one has measured the real speed; one 2026 study models it at about 0.2 m/s.</p>
          <p>Sources: Herodotus, Histories 2.124; Vaclav Smil, IEEE Spectrum (2020); Mark Lehner&apos;s quarrying tests, cited by De Haan (2009); Fall et al., Physical Review Letters (2014), on wet sand; Preprints.org 202610.0852 on sledge speed; Craig B. Smith&apos;s construction model; AERA and Richard Redding on the workers&apos; town and its food; UK MoD JSP 375 on water.</p>
        </div>
      </footer>
    </div>
  );
}
