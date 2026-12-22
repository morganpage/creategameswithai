import { titleFont as title, bodyFont as body } from "../fonts";
import AiComputer from "./AiComputer";
import { SimCta, SimFaq, SimJsonLd, SimNav, SimVideo, SimWatchLine } from "../SimPage";
import SimShare from "../SimShare";
import { simMetadata } from "../sims";
import "../money-stack/money-stack.css";

// Companion page for the Ask Pixie "How Big Is the Biggest AI Computer?" video. Shares the money-stack styles and art.

export const metadata = simMetadata("ai-computer");

const KITCHEN: [string, number, string][] = [
  ["Typical question", 0.33, "0.33 Wh"],
  ["Average question", 2.9, "2.9 Wh"],
  ["Charging a phone", 16.2, "about 16 Wh"],
  ["Boiling 1 litre", 103, "about 100 Wh"],
];

export default function AiComputerPage() {
  return (
    <div className={`ms ${title.variable} ${body.variable}`}>
      <SimJsonLd slug="ai-computer" />
      <header className="band">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="kick"><img src="/sims/money-stack/pixie.png" alt="" width={208} height={302} />Ask Pixie · the AI computer simulator</div>
          <h1>How big is the biggest AI computer?</h1>
          <p className="lede">Light up a city with one AI building, ask it billions of questions, print everything an AI read, then pay for it all in $1 bills.</p>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 12 }}>
        <AiComputer />
      </section>

      <SimVideo slug="ai-computer" />

      <section className="band" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <h2>One question vs your kitchen</h2>
          <p className="lede" style={{ marginBottom: 18 }}>Electricity used. Each bar is drawn to scale, so a typical question is the one you can barely see.</p>
          <div className="cmp">
            <div className="grp">
              {KITCHEN.map(([name, wh, label]) => (
                <div className="bar" key={name}><span>{name}</span><div className="trk"><i style={{ width: `${wh / 1.6}%` }} /><em>{label}</em></div></div>
              ))}
            </div>
          </div>
          <p className="lede">One question is tiny. But 2.5 billion messages a day add up to about 7 gigawatt-hours, and the biggest AI building uses that much in about 7 hours.</p>
          <h2 style={{ marginTop: 32 }}>The catch</h2>
          <p className="lede">Most of these numbers are estimates. The energy per question is OpenAI&apos;s own figure, and it leaves out training. Epoch AI says its cost estimates are usually right to within a factor of 1.6. And the site is still growing: by early 2028, Epoch expects about 1.9 gigawatts and $73 billion.</p>
        </div>
      </section>

      <SimFaq slug="ai-computer" />
      <SimShare slug="ai-computer" />
      <SimNav slug="ai-computer" />
      <SimCta slug="ai-computer" />

      <footer className="band">
        <div className="wrap">
          <SimWatchLine slug="ai-computer" />
          <p>Questions: a typical (median) one uses 0.33 Wh and 0.91 ml of water, an average one 2.9 Wh and 11 ml, counting water used by power stations. An 80 W TV, 16.2 Wh to charge a phone, 103 Wh to boil 1 litre, 2.5 million litres in an Olympic pool. The day of ChatGPT is 2.5 billion messages at the average.</p>
          <p>Reading: 36 trillion tokens at about 0.75 words each is about 27 trillion words. We use 500 words a sheet, 0.1 mm a sheet, and 250 words a minute without stopping.</p>
          <p>The building: about 1,037 MW of computer power and $39.3 billion so far, projected at 1,925 MW and $72.9 billion by early 2028. A US home averages 865 kWh a month (1.18 kW) with about 2.5 people. A $1 bill is 0.0043 inches (about 0.109 mm) thick and weighs 1 g. Landmarks: Big Ben&apos;s tower 96 m, Burj Khalifa 828 m, Everest 8,849 m, edge of space 100 km, Space Station about 400 km.</p>
          <p>Sources: <a href="https://openai.com/index/how-much-water-and-electricity-does-ai-use/">OpenAI on water and electricity</a> (December 2026); OpenAI&apos;s message count (July 2025); Alibaba&apos;s Qwen 3 (2025) for the training text; <a href="https://epoch.ai/data/ai-data-centers">Epoch AI&apos;s Frontier Data Centers hub</a> (November 2026) for the New Carlisle, Indiana site, built by Amazon for Anthropic; the US Energy Information Administration (2024) for homes.</p>
        </div>
      </footer>
    </div>
  );
}
