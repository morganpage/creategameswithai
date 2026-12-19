"use client";

import { useState } from "react";
import { SITE, getSim, simPath } from "./sims";

export default function SimShare({ slug }: { slug: string }) {
  const sim = getSim(slug);
  const [copied, setCopied] = useState(false);
  const page = `${SITE}${simPath(sim)}`;
  const copyUrl = `${page}?utm_source=share&utm_medium=copy&utm_campaign=${sim.slug}`;
  const shareUrl = `${page}?utm_source=share&utm_medium=social&utm_campaign=${sim.slug}`;
  const xHref = `https://x.com/intent/post?text=${encodeURIComponent(sim.shareText)}&url=${encodeURIComponent(shareUrl)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(copyUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="band share-band">
      <div className="wrap">
        <h2>Share this sim</h2>
        <p className="lede">{sim.sharePrompt}</p>
        <div className="share-row">
          <a
            className={`btn plausible-event-name=Share+X plausible-event-sim=${sim.slug}`}
            href={xHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Share on X
          </a>
          <button
            type="button"
            className={`share-copy plausible-event-name=Copy+Link plausible-event-sim=${sim.slug}`}
            onClick={copyLink}
          >
            {copied ? "Link copied" : "Copy link"}
          </button>
        </div>
      </div>
    </section>
  );
}
