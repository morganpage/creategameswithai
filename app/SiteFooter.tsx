const SITE_LINKS = [
  {
    href: "/guide",
    label: "5-Minute Guide",
    ariaLabel: "Make a game with AI in 5 minutes guide",
  },
  {
    href: "/sims",
    label: "Ask Pixie Sims",
    ariaLabel: "Ask Pixie simulators",
  },
] as const;

const CHANNELS = [
  {
    href: "https://www.skool.com/ai-craft/about",
    label: "Skool Community",
    ariaLabel: "Create Games with AI Skool community",
  },
  {
    href: "https://www.gudarcade.com/",
    label: "gud arcade",
    ariaLabel: "gud arcade",
  },
  {
    href: "https://www.youtube.com/@MorganPageTech",
    label: "YouTube (@MorganPageTech)",
    ariaLabel: "Morgan Page Tech on YouTube",
  },
  {
    href: "https://www.youtube.com/@AskPixie",
    label: "YouTube (@AskPixie)",
    ariaLabel: "Ask Pixie on YouTube",
  },
  {
    href: "https://x.com/PlatoEvolved",
    label: "X (@PlatoEvolved)",
    ariaLabel: "Plato Evolved on X",
  },
] as const;

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-copy">
          © CREATE GAMES WITH AI · MORGAN PAGE · GAME OVER? NEVER.
        </p>
        <nav aria-label="Create Games with AI site">
          <ul className="site-footer-links">
            {SITE_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} aria-label={link.ariaLabel}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Create Games with AI channels">
          <ul className="site-footer-links">
            {CHANNELS.map((channel) => (
              <li key={channel.href}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={channel.ariaLabel}
                >
                  {channel.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
