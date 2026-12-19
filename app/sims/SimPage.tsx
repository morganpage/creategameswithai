import Link from "next/link";
import {
  SKOOL,
  getSim,
  simJsonLd,
  simNeighbors,
  simPath,
  videoEmbedUrl,
  videoWatchUrl,
} from "./sims";

export function SimJsonLd({ slug }: { slug: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(simJsonLd(slug)) }}
    />
  );
}

export function SimVideo({ slug }: { slug: string }) {
  const sim = getSim(slug);
  const videos = sim.videos;
  if (!videos?.length) return null;
  const main = videos.find((v) => !v.short) ?? videos[0];
  const shorts = videos.filter((v) => v.short);
  return (
    <section className="band video-band">
      <div className="wrap">
        <h2>Watch the Ask Pixie video</h2>
        <div className="video-frame">
          <iframe
            src={videoEmbedUrl(main)}
            title={main.name}
            width={560}
            height={315}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <p className="lede">
          <a href={videoWatchUrl(main)} target="_blank" rel="noopener noreferrer">
            Watch “{main.name}” on YouTube
          </a>
        </p>
        {shorts.length > 0 && (
          <p className="lede">
            Shorts:{" "}
            {shorts.map((v, i) => (
              <span key={v.id}>
                {i > 0 && " · "}
                <a href={videoWatchUrl(v)} target="_blank" rel="noopener noreferrer">
                  {v.name.replace(/ #shorts$/i, "").replace(/ #science #curiosity$/i, "")}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}

export function SimFaq({ slug }: { slug: string }) {
  const sim = getSim(slug);
  return (
    <section className="band faq-band">
      <div className="wrap">
        <h2>Questions people ask</h2>
        <dl className="faq">
          {sim.faqs.map((f) => (
            <div key={f.q} className="faq-item">
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function SimNav({ slug }: { slug: string }) {
  const { prev, next, others } = simNeighbors(slug);
  return (
    <section className="band nav-band">
      <div className="wrap">
        <nav className="sim-links" aria-label="More Ask Pixie simulators">
          <Link rel="prev" href={simPath(prev)}>
            ← Previous: {prev.shortName}
          </Link>
          <Link href="/sims">All sims</Link>
          <Link rel="next" href={simPath(next)}>
            Next: {next.shortName} →
          </Link>
        </nav>
        <div className="try-another">
          <h2>Try another sim</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={simPath(o)}>{o.shortName}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SimCta({ slug }: { slug: string }) {
  return (
    <section className="band cta">
      <div className="wrap">
        <a
          href={SKOOL}
          className={`plausible-event-name=Join+Skool plausible-event-position=${slug}-banner`}
          aria-label="Create Games With AI community"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sims/money-stack/banner.jpg"
            alt="Create Games With AI: master AI game development, publish games and earn"
            width={1084}
            height={576}
          />
        </a>
        <div>
          <h2>Build sims like this with AI</h2>
          <p className="lede">
            <strong>Built with AI.</strong> This simulator was made with AI, and you can make your own in about 5 minutes, no coding needed.
          </p>
          <div className="cta-actions">
            <a
              className={`btn plausible-event-name=Starter+Kit plausible-event-position=${slug}-cta`}
              href="/#starter-kit"
            >
              Get the free starter kit
            </a>
            <a
              className={`btn btn-ghost plausible-event-name=Join+Skool plausible-event-position=${slug}-button`}
              href={SKOOL}
            >
              Join Create Games With AI
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SimWatchLine({ slug }: { slug: string }) {
  const sim = getSim(slug);
  const main = sim.videos?.find((v) => !v.short) ?? sim.videos?.[0];
  return (
    <p>
      Watch the video:{" "}
      {main ? (
        <a href={videoWatchUrl(main)}>{main.name}</a>
      ) : (
        <a href="https://www.youtube.com/@AskPixie">Ask Pixie on YouTube</a>
      )}
      . More from <a href="/">Create Games with AI</a>.
    </p>
  );
}
