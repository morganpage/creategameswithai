import type { Metadata } from "next";

const SITE = "https://www.creategameswithai.com";
const PATH = "/guide";
const TITLE = "Make a Game with AI in 5 Minutes: Beginner Guide";
const DESCRIPTION =
  "A practical guide to making your first playable game with AI, with no coding. Choose a tiny idea, describe it to an AI chat, test it, improve it, and share it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: "Create Games with AI",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Create Games with AI: make your first game with AI in 5 minutes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
};

const label = { fontFamily: "'Press Start 2P', monospace", fontSize: "11px", lineHeight: 1.7 } as const;
const h2 = {
  margin: 0,
  fontFamily: "'Barlow Condensed', sans-serif",
  fontWeight: 800,
  textTransform: "uppercase" as const,
  fontSize: "clamp(32px, 5vw, 48px)",
  lineHeight: 1,
} as const;
const p = { margin: 0, color: "#E4DBFF", fontSize: "18px", lineHeight: 1.6 } as const;
const card = {
  background: "#170D33",
  border: "4px solid #29E7FF",
  padding: "28px",
  display: "flex",
  flexDirection: "column" as const,
  gap: "14px",
} as const;
const list = { margin: 0, padding: "0 0 0 1.2em", color: "#E4DBFF", fontSize: "18px", lineHeight: 1.65 } as const;

const STEPS = [
  {
    name: "Choose a tiny game idea",
    text: "Pick one verb, one player action and one win or lose condition. Flappy Bird, a catch-the-falling-object game, or a one-screen clicker all fit. Save open worlds and multiplayer for later.",
  },
  {
    name: "Describe it to an AI chat",
    text: "Open a free AI chat such as Claude, ChatGPT or Gemini. Ask for a single HTML file that runs in the browser, name the controls, and say what happens when the player wins or loses.",
  },
  {
    name: "Get a first playable version",
    text: "In Claude the game can appear beside the chat so you can click and play. Elsewhere, copy the code into a file called game.html and open it in your browser. Your only goal is something you can control.",
  },
  {
    name: "Test and improve it",
    text: "Play for a minute, then tell the AI exactly what feels wrong or boring. Ask for the full file again after each change so you always have one working version.",
  },
  {
    name: "Share or publish it",
    text: "Send the link or file to a friend, post it in the Create Games with AI Skool community for feedback, or later explore Animaitor for your own sprites and publishing on gud arcade with Premium.",
  },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE}${PATH}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "5-minute AI game guide", item: `${SITE}${PATH}` },
      ],
    },
    {
      "@type": "HowTo",
      "@id": `${SITE}${PATH}#howto`,
      name: "Make a game with AI in 5 minutes",
      description: DESCRIPTION,
      totalTime: "PT5M",
      step: STEPS.map((step, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: step.name,
        text: step.text,
        url: `${SITE}${PATH}#step-${i + 1}`,
      })),
    },
  ],
};

export default function GuidePage() {
  return (
    <div className="scan" style={{ backgroundColor: "#0B0620", color: "#F5F1FF", fontFamily: "'Barlow', system-ui, sans-serif", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header style={{ maxWidth: "900px", margin: "0 auto", padding: "20px 24px", display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "space-between", alignItems: "center" }}>
        <a href="/" style={{ ...label, color: "#F5F1FF", textDecoration: "none" }}>
          CREATE GAMES <span style={{ color: "#FF6A00" }}>WITH AI</span>
        </a>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center" }}>
          <a href="/sims" className="plausible-event-name=Sims+Index plausible-event-position=guide-header" style={{ ...label, color: "#29E7FF", textDecoration: "none", borderBottom: "3px solid #29E7FF", paddingBottom: "4px" }}>
            PLAY THE SIMS
          </a>
          <a href="https://www.skool.com/ai-craft/about" className="plausible-event-name=Join+Skool plausible-event-position=guide-header" style={{ background: "#FF6A00", color: "#1A0A00", padding: "14px 20px", ...label, textDecoration: "none", boxShadow: "4px 4px 0 #FFD23F" }}>
            INSERT COIN
          </a>
        </div>
      </header>

      <main style={{ maxWidth: "820px", margin: "0 auto", padding: "32px 20px 96px", display: "flex", flexDirection: "column", gap: "28px" }}>
        <nav aria-label="Breadcrumb" style={{ ...label, color: "#A99BD6", fontSize: "10px" }}>
          <a href="/" style={{ color: "#FFD23F", textDecoration: "none" }}>Home</a>
          <span aria-hidden="true"> · </span>
          <span style={{ color: "#F5F1FF" }}>5-minute AI game guide</span>
        </nav>

        <header style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ ...label, alignSelf: "flex-start", background: "#29E7FF", color: "#002A33", padding: "10px 14px" }}>BEGINNER GUIDE</div>
          <h1 style={{ ...h2, fontSize: "clamp(44px, 7vw, 80px)", lineHeight: 0.95 }}>Make a game with AI in 5 minutes</h1>
          <p style={p}>
            You do not need to code. You need a tiny idea, a clear prompt, and a few rounds of “play it, then tell the AI what to fix.” This guide walks through that loop from blank chat to something you can share.
          </p>
          <p style={{ ...p, fontSize: "16px", color: "#A99BD6" }}>
            Want the ready-made prompts? Grab the free{" "}
            <a href="/#starter-kit" className="plausible-event-name=Starter+Kit+Jump plausible-event-position=guide-intro">starter kit</a>
            {" "}on the homepage, or open the{" "}
            <a href="/starter-kit" className="plausible-event-name=Starter+Kit+Page plausible-event-position=guide-intro">delivery page</a>
            {" "}if you already have access.
          </p>
        </header>

        <section style={{ background: "#FFD23F", color: "#1A1200", padding: "18px 22px", display: "flex", flexWrap: "wrap", gap: "16px 28px", ...label, fontSize: "10px" }}>
          <span>★ NO CODING NEEDED</span>
          <span>★ ONE HTML FILE</span>
          <span>★ PLAY IN YOUR BROWSER</span>
        </section>

        <section id="step-1" style={card}>
          <div style={{ ...label, color: "#29E7FF" }}>STEP 1</div>
          <h2 style={h2}>{STEPS[0].name}</h2>
          <p style={p}>{STEPS[0].text}</p>
          <p style={{ ...p, fontSize: "16px", color: "#A99BD6" }}>Good first ideas:</p>
          <ul style={list}>
            <li>A bird that flaps through gaps</li>
            <li>A basket that catches falling fruit</li>
            <li>A runner that jumps over obstacles</li>
            <li>A paddle that bounces a ball</li>
          </ul>
          <p style={p}>
            If you want inspiration for interactive toys built with AI, play the{" "}
            <a href="/sims" className="plausible-event-name=Sims+Index plausible-event-position=guide-step-1">Ask Pixie simulators</a>.
          </p>
        </section>

        <section id="step-2" style={card}>
          <div style={{ ...label, color: "#29E7FF" }}>STEP 2</div>
          <h2 style={h2}>{STEPS[1].name}</h2>
          <p style={p}>{STEPS[1].text}</p>
          <p style={p}>A solid prompt usually includes:</p>
          <ul style={list}>
            <li>The game in one sentence</li>
            <li>How the player moves or clicks</li>
            <li>What scores points, what ends the game</li>
            <li>“Give me one complete HTML file with CSS and JavaScript inside”</li>
          </ul>
          <p style={{ ...p, fontSize: "16px", color: "#A99BD6" }}>
            Free chats that work well for this:{" "}
            <a href="https://claude.ai" target="_blank" rel="noopener noreferrer" className="plausible-event-name=AI+Chat+Click plausible-event-chat=claude">Claude</a>,{" "}
            <a href="https://chatgpt.com" target="_blank" rel="noopener noreferrer" className="plausible-event-name=AI+Chat+Click plausible-event-chat=chatgpt">ChatGPT</a>
            {" "}and{" "}
            <a href="https://gemini.google.com" target="_blank" rel="noopener noreferrer" className="plausible-event-name=AI+Chat+Click plausible-event-chat=gemini">Gemini</a>.
          </p>
        </section>

        <section id="step-3" style={{ ...card, borderColor: "#FFD23F" }}>
          <div style={{ ...label, color: "#FFD23F" }}>STEP 3</div>
          <h2 style={h2}>{STEPS[2].name}</h2>
          <p style={p}>{STEPS[2].text}</p>
          <p style={p}>
            Do not polish yet. If the character moves and the game reacts, you have crossed the hard part. The free starter kit on this site is built around that same three-step path: open a chat, paste a prompt, play.
          </p>
        </section>

        <section id="step-4" style={card}>
          <div style={{ ...label, color: "#29E7FF" }}>STEP 4</div>
          <h2 style={h2}>{STEPS[3].name}</h2>
          <p style={p}>{STEPS[3].text}</p>
          <p style={p}>Useful follow-ups:</p>
          <ul style={list}>
            <li>“The jump feels floaty. Make gravity stronger and give me the full file again.”</li>
            <li>“Add a score that goes up when I collect coins.”</li>
            <li>“Change the player to a cat and make the background night-time.”</li>
            <li>“It crashes when I hit the wall. Fix that bug and return the full file.”</li>
          </ul>
          <p style={{ ...p, fontSize: "16px", color: "#A99BD6" }}>
            One change at a time keeps the AI from rewriting everything at once and breaking what already works.
          </p>
        </section>

        <section id="step-5" style={{ ...card, borderColor: "#FF3D8B" }}>
          <div style={{ ...label, color: "#FF3D8B" }}>STEP 5</div>
          <h2 style={h2}>{STEPS[4].name}</h2>
          <p style={p}>{STEPS[4].text}</p>
          <ul style={list}>
            <li>
              Join the{" "}
              <a href="https://www.skool.com/ai-craft/about" className="plausible-event-name=Join+Skool plausible-event-position=guide-step-5">Create Games with AI Skool community</a>
              {" "}to share builds, follow mini quests and enter weekly competitions.
            </li>
            <li>
              Premium includes Animaitor for game-ready sprites and animations, plus the Publish and Earn course for listing on{" "}
              <a href="https://www.gudarcade.com/" target="_blank" rel="noopener noreferrer" className="plausible-event-name=Gud+Arcade plausible-event-position=guide-step-5">gud arcade</a>.
            </li>
          </ul>
        </section>

        <section style={{ ...card, borderColor: "#2FF801" }}>
          <div style={{ ...label, color: "#2FF801" }}>COMMON STICKING POINTS</div>
          <h2 style={h2}>If it will not run</h2>
          <ul style={list}>
            <li>Ask for the complete HTML file again, not a snippet.</li>
            <li>Save it as <code>game.html</code> and open it with a double-click in your browser.</li>
            <li>Describe the bug in plain language: what you did, what you expected, what happened.</li>
            <li>If the idea is too big, cut it down to one screen and one action.</li>
          </ul>
        </section>

        <section style={{ background: "#FF6A00", color: "#1A0A00", padding: "36px 28px", display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start", boxShadow: "8px 8px 0 #FFD23F" }}>
          <div style={label}>CONTINUE?</div>
          <h2 style={h2}>Make your first game tonight</h2>
          <p style={{ ...p, color: "#1A0A00" }}>
            Get the free starter kit for a ready prompt, or start a 7-day free trial in the community and move from first game to feedback, competitions and shipping.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="/#starter-kit" className="plausible-event-name=Starter+Kit+Jump plausible-event-position=guide-cta" style={{ background: "#0B0620", color: "#FFD23F", padding: "18px 24px", ...label, fontSize: "12px", textDecoration: "none", boxShadow: "5px 5px 0 #FFD23F" }}>
              FREE STARTER KIT ▶
            </a>
            <a href="https://www.skool.com/ai-craft/about" className="plausible-event-name=Join+Skool plausible-event-position=guide-cta" style={{ background: "#FFD23F", color: "#1A1200", padding: "18px 24px", ...label, fontSize: "12px", textDecoration: "none", boxShadow: "5px 5px 0 #0B0620" }}>
              JOIN FREE TRIAL ▶
            </a>
          </div>
        </section>

        <p style={{ ...label, fontSize: "10px", color: "#A99BD6", margin: 0 }}>
          More to explore: <a href="/sims">Ask Pixie sims</a> · <a href="/">Create Games with AI</a> · <a href="https://www.gudarcade.com/" target="_blank" rel="noopener noreferrer">gud arcade</a>
        </p>
      </main>
    </div>
  );
}
