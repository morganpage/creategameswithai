// Every Ask Pixie simulator, newest first. Read by /sims, the homepage and the sitemap:
// adding a sim is one entry here (plus its page under app/sims/<slug>).

import type { Metadata } from "next";

export const SITE = "https://www.creategameswithai.com";
export const SKOOL = "https://www.skool.com/ai-craft/about";

export type SimFaq = { q: string; a: string };

export type SimVideo = {
  id: string;
  name: string;
  description: string;
  uploadDate: string; // ISO 8601
  duration: string; // ISO 8601 duration, e.g. PT5M18S
  short?: boolean;
};

export type Sim = {
  slug: string; // folder under app/sims, served at /sims/<slug>
  title: string; // card heading: the video's question
  shortName: string; // compact label for prev/next links
  hook: string; // one line under the title
  thumb?: string; // 16:9 image under /public, optional
  thumbAlt: string; // descriptive alt for cards on / and /sims
  ogImageAlt: string;
  metaTitle: string;
  metaDescription: string;
  crumbName: string; // BreadcrumbList leaf name
  faqs: SimFaq[];
  sharePrompt: string;
  shareText: string; // X post body; the share URL is attached separately
  // Published Ask Pixie videos. Leave undefined until a video is live —
  // rice-chessboard, penny-double and human-tower have none yet. When one
  // publishes, add a `videos` array (see paper-fold / money-stack) so the
  // page embeds it and emits VideoObject JSON-LD. Do not add placeholder
  // VideoObject markup before the video exists.
  videos?: SimVideo[];
};

export const SIMS: Sim[] = [
  {
    slug: "rice-chessboard",
    title: "One grain of rice, doubled on every square of a chessboard",
    shortName: "Rice on a Chessboard",
    hook: "Lay each square's grains end to end and watch the rice pass the Eiffel Tower, the Moon, the Sun and the nearest star.",
    thumb: "/sims/rice-chessboard/thumb.jpg",
    thumbAlt: "Rice on a chessboard simulator thumbnail: a chessboard with a pile of rice and Pixie the cat, labelled 1 grain, doubled",
    ogImageAlt: "Rice on a chessboard simulator thumbnail: a chessboard with a pile of rice and Pixie the cat",
    metaTitle: "Rice on a Chessboard Simulator: How Many Grains?",
    metaDescription: "Fill the chessboard yourself: one grain, doubled on every square. 18.4 quintillion grains in all, about 461 billion tonnes, reaching past the Sun.",
    crumbName: "Rice on a Chessboard Simulator",
    faqs: [
      {
        q: "How many grains of rice are on the chessboard in total?",
        a: "18,446,744,073,709,551,615 grains: 2 to the power of 64, minus 1. Square 1 holds one grain and every square doubles the one before, so square 64 alone holds 9,223,372,036,854,775,808 grains.",
      },
      {
        q: "How much does all the rice on the chessboard weigh?",
        a: "About 461 billion tonnes, roughly 840 years of the world's rice. That assumes a long-grain rice grain weighs about 25 mg and the world grows about 550 million tonnes of milled rice a year.",
      },
      {
        q: "Which square holds more rice than the world grows in a year?",
        a: "Square 56. Each square holds one more grain than all the squares before it put together, so the first half of the board is only about 107 tonnes and the second half is where the numbers explode.",
      },
      {
        q: "How far would the rice reach if you laid the grains end to end?",
        a: "The line passes the Eiffel Tower, the Moon, the Sun and the nearest star, Proxima Centauri, 4.25 light-years away. One grain of long-grain rice is about 7 mm long.",
      },
    ],
    sharePrompt: "How far did your rice get? Share the square you reached and see if a friend can beat it.",
    shareText: "One grain of rice on square 1, doubled on every square. By square 64 the whole board holds 18,446,744,073,709,551,615 grains, about 461 billion tonnes. Fill it yourself in this simulator 🍚♟️",
    // No Ask Pixie rice video published yet.
  },
  {
    slug: "penny-double",
    title: "$1 million now, or a penny doubled every day?",
    shortName: "Penny Doubled Every Day",
    hook: "Double one penny every day and watch the stack pass Big Ben, space, the Moon and the Sun.",
    thumb: "/sims/penny-double/thumb.jpg",
    thumbAlt: "Penny doubling simulator thumbnail: $1 million or 1 cent doubled daily, with Pixie the cat",
    ogImageAlt: "Penny doubling simulator thumbnail: $1 million or 1 cent doubled daily, with Pixie the cat",
    metaTitle: "Penny Doubled Every Day: $1 Million or the Penny? Simulator",
    metaDescription: "$1 million now, or a penny doubled every day for 30 days? Double it yourself: the penny reaches $5,368,709.12 on day 30 and passes the million on day 28.",
    crumbName: "Penny Doubling Simulator",
    faqs: [
      {
        q: "How much is a penny doubled every day for 30 days?",
        a: "$5,368,709.12 on day 30, more than five times the $1 million. By day 31 the pile is worth $10,737,418.24.",
      },
      {
        q: "On which day does the doubled penny pass $1 million?",
        a: "Day 28. The penny spends almost four weeks behind: on day 20 the million is still ahead by $994,757.",
      },
      {
        q: "Could anyone actually be paid a penny doubled every day?",
        a: "Not for long. By day 39 you would need about 275 billion pennies, more than the roughly 250 billion thought to be left in the US, and the US Mint struck its last penny in November 2025.",
      },
      {
        q: "How tall is the stack of doubled pennies?",
        a: "It depends on the day, and the simulator shows the height as you go. One US penny is 1.52 mm thick and weighs 2.5 g, and the stack passes Big Ben, space, the Moon and the Sun as the days go on.",
      },
    ],
    sharePrompt: "Which day did your penny pass $1 million? Share your day and challenge a friend.",
    shareText: "$1 million now, or a penny doubled every day for 30 days? The penny looks tiny for weeks, then hits $5,368,709.12 on day 30. Try it yourself 🪙",
    // No Ask Pixie penny video published yet.
  },
  {
    slug: "human-tower",
    title: "What if everyone stood on each other's shoulders?",
    shortName: "Human Tower",
    hook: "Stack people 1.4 metres at a time and watch the tower pass Big Ben, space, the Moon and the Sun.",
    thumb: "/sims/human-tower/thumb.jpg",
    thumbAlt: "Human tower simulator thumbnail: people standing on each other's shoulders beside Pixie the cat, labelled 8.2 billion people",
    ogImageAlt: "Human tower simulator thumbnail: people standing on each other's shoulders beside Pixie the cat",
    metaTitle: "Human Tower Simulator: Everyone on Each Other's Shoulders",
    metaDescription: "Stack people 1.4 m at a time and see how high we reach. All 8.24 billion alive pass the Moon with 275 million people, and everyone who ever lived passes the Sun.",
    crumbName: "Human Tower Simulator",
    faqs: [
      {
        q: "How high would everyone alive reach standing on each other's shoulders?",
        a: "About 11.5 million km, well past the Moon. That is about 8.24 billion people, each adding about 1.4 metres.",
      },
      {
        q: "How many people does it take to reach the Moon?",
        a: "About 275 million people, each adding about 1.4 metres, to cover the Moon's average distance of 384,400 km.",
      },
      {
        q: "How high would everyone who ever lived reach?",
        a: "About 117 billion people have ever been born, and stacked at 1.4 metres each they would reach about 164 million km, past the Sun, which is about 149.6 million km away.",
      },
      {
        q: "Could people really build a tower like this?",
        a: "No. The person at the bottom of the full tower would carry about 412 million tonnes, and real human towers, the castells of Catalonia, top out at about ten levels.",
      },
    ],
    sharePrompt: "How many people did you stack, and which landmark did your tower pass? Share it.",
    shareText: "What if everyone alive stood on each other's shoulders? All 8.24 billion of us would reach about 11.5 million km up, far past the Moon. It only takes about 275 million people to get there 🧍",
    // No Ask Pixie human tower video published yet.
  },
  {
    slug: "paper-fold",
    title: "Fold paper 42 times and it reaches the Moon",
    shortName: "Fold Paper 42 Times",
    hook: "Every fold doubles the thickness. Watch one sheet pass a skyscraper, space, the Moon and the Sun.",
    thumb: "/sims/paper-fold/thumb.jpg",
    thumbAlt: "Paper folding simulator thumbnail: a folded sheet of paper next to the Moon, labelled fold it 42 times",
    ogImageAlt: "Paper folding simulator thumbnail: a folded sheet of paper next to the Moon, labelled fold it 42 times",
    metaTitle: "Fold Paper 42 Times Simulator: Does It Reach the Moon?",
    metaDescription: "Fold one sheet of paper again and again and watch it pass a skyscraper, space and the Moon. See why 42 folds reach the Moon, and why real paper stops at about 7.",
    crumbName: "Paper Folding Simulator",
    faqs: [
      {
        q: "Does folding paper 42 times really reach the Moon?",
        a: "In theory, yes. Starting from printer paper 0.1 mm thick, each fold doubles the thickness, and after 42 folds it is about 440,000 km thick, past the Moon's average distance of 384,400 km.",
      },
      {
        q: "How many times can you fold a piece of paper in real life?",
        a: "Most people manage about 7 folds. Britney Gallivan was the first to reach 12, in 2002, with a strip about 1.2 km long, and a school team later managed 13 with about 16 km of toilet paper.",
      },
      {
        q: "Why does folded paper grow so fast?",
        a: "Every fold doubles the thickness, so each fold adds as much as everything before it. Folding once a second would reach the Moon in 42 seconds, while stacking $1 bills at one a second would take about 112,000 years.",
      },
      {
        q: "How thick is paper folded 7 times?",
        a: "12.8 mm, with 128 layers, starting from printer paper 0.1 mm thick. The simulator lets you change the paper thickness and keep folding.",
      },
    ],
    sharePrompt: "How many folds did you manage before your paper passed the Moon? Share your fold count.",
    shareText: "Fold a sheet of paper 42 times and, in theory, it's about 440,000 km thick, past the Moon. In real life most people stop at about 7. Fold it yourself 📄🌙",
    videos: [
      {
        id: "-dNcMvMeAsE",
        name: "What If You Folded Paper 42 Times?",
        description: "How many times would you have to fold a sheet of paper to reach the Moon? Pixie kept folding to find out.",
        uploadDate: "2026-12-17T19:00:06+00:00",
        duration: "PT5M18S",
      },
    ],
  },
  {
    slug: "money-stack",
    title: "What if you earned $1 every second?",
    shortName: "$1 a Second Money Stack",
    hook: "Stack a bill every second and watch your money pass Big Ben, Everest, space and the Moon.",
    thumb: "/sims/money-stack/thumb.jpg",
    thumbAlt: "Money stack simulator thumbnail: a phone showing a $1,000,000 bank balance beside Pixie the cat, labelled how long?",
    ogImageAlt: "Money stack simulator thumbnail: a phone showing a $1,000,000 bank balance beside Pixie the cat",
    metaTitle: "$1 a Second Money Stack Simulator: How Tall, How Long?",
    metaDescription: "Earn $1 every second and stack the bills past Big Ben, Everest, space and the Moon. A million takes 11.6 days, a billion 31.7 years, a trillion about 31,700.",
    crumbName: "$1 Per Second Simulator",
    faqs: [
      {
        q: "How long does it take to earn $1 million at $1 a second?",
        a: "1 million seconds, which is 11.6 days. The stack of $1 bills would be 109 metres tall, taller than Big Ben's Elizabeth Tower at 96 m.",
      },
      {
        q: "How long does it take to become a billionaire at $1 a second?",
        a: "1 billion seconds, which is 31.7 years. A trillion seconds is about 31,700 years.",
      },
      {
        q: "Could you earn $1 billion at $1 a second in a lifetime?",
        a: "No. An 80-year life is about 2.5 billion seconds, so even starting at birth, a dollar a second ends a life at roughly $2.5 billion, and $1 billion alone takes 31.7 years.",
      },
      {
        q: "How tall is a stack of $1 billion in $1 bills?",
        a: "About 109 km, higher than the edge of space at 100 km. One US $1 bill is about 0.109 mm thick and weighs about 1 g.",
      },
    ],
    sharePrompt: "How far did your stack get: past Everest, into space, or to the Moon? Share your result.",
    shareText: "A million seconds is 11.6 days. A billion seconds is 31.7 years. At $1 a second, here's how long each takes and how tall the stack of bills gets 💵",
    videos: [
      {
        id: "0vE4nRlRkJk",
        name: "What If You Earned $1 Every Second?",
        description: "How long until a dollar a second makes you a billionaire? Pixie stacked every bill to find out.",
        uploadDate: "2026-12-14T15:46:37+00:00",
        duration: "PT5M28S",
      },
      {
        id: "9XlM2JQXxfc",
        name: "$1 every second. When are you a billionaire? #shorts",
        description: "One dollar every second, stacked as bills. Here's when you hit a billion, and how tall the stack is.",
        uploadDate: "2026-12-17T16:00:00+00:00",
        duration: "PT27S",
        short: true,
      },
      {
        id: "Z9QhPvM-Gsk",
        name: "Why you can't wrap your brain around 1 billion #science #curiosity",
        description: "A million seconds is 11.6 days. A billion is 31.7 years. Full video and simulator below.",
        uploadDate: "2026-12-16T18:00:16+00:00",
        duration: "PT31S",
        short: true,
      },
    ],
  },
];

export const simPath = (s: Sim) => `/sims/${s.slug}`;

export function getSim(slug: string): Sim {
  const sim = SIMS.find((s) => s.slug === slug);
  if (!sim) throw new Error(`Unknown sim: ${slug}`);
  return sim;
}

export function simNeighbors(slug: string) {
  const i = SIMS.findIndex((s) => s.slug === slug);
  if (i < 0) throw new Error(`Unknown sim: ${slug}`);
  const prev = SIMS[(i - 1 + SIMS.length) % SIMS.length];
  const next = SIMS[(i + 1) % SIMS.length];
  const others = SIMS.filter((s) => s.slug !== slug);
  return { prev, next, others };
}

export function videoWatchUrl(v: SimVideo) {
  return v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
}

export function videoEmbedUrl(v: SimVideo) {
  return `https://www.youtube.com/embed/${v.id}`;
}

export function simMetadata(slug: string): Metadata {
  const s = getSim(slug);
  const image = s.thumb ?? "/og.jpg";
  const width = s.thumb ? 640 : 1200;
  const height = s.thumb ? 360 : 630;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: simPath(s) },
    openGraph: {
      type: "website",
      url: simPath(s),
      title: s.metaTitle,
      description: s.metaDescription,
      images: [{ url: image, width, height, alt: s.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: s.metaTitle,
      description: s.metaDescription,
      images: [{ url: image, alt: s.ogImageAlt }],
    },
  };
}

export function simJsonLd(slug: string) {
  const s = getSim(slug);
  const url = `${SITE}${simPath(s)}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Ask Pixie Simulators", item: `${SITE}/sims` },
        { "@type": "ListItem", position: 3, name: s.crumbName, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  for (const v of s.videos ?? []) {
    graph.push({
      "@type": "VideoObject",
      "@id": `${url}#video-${v.id}`,
      name: v.name,
      description: v.description,
      thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`],
      uploadDate: v.uploadDate,
      duration: v.duration,
      embedUrl: videoEmbedUrl(v),
      contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
      publisher: { "@id": `${SITE}/#org` },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
