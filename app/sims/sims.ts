// Every Ask Pixie simulator, newest first. Read by /sims, the homepage and the sitemap:
// adding a sim is one entry here (plus its page under app/sims/<slug>).

export type Sim = {
  slug: string; // folder under app/sims, served at /sims/<slug>
  title: string; // card heading: the video's question
  hook: string; // one line under the title
  thumb?: string; // 16:9 image under /public, optional
};

export const SIMS: Sim[] = [
  {
    slug: "rice-chessboard",
    title: "One grain of rice, doubled on every square of a chessboard",
    hook: "Lay each square's grains end to end and watch the rice pass the Eiffel Tower, the Moon, the Sun and the nearest star.",
    thumb: "/sims/rice-chessboard/thumb.jpg",
  },
  {
    slug: "penny-double",
    title: "$1 million now, or a penny doubled every day?",
    hook: "Double one penny every day and watch the stack pass Big Ben, space, the Moon and the Sun.",
    thumb: "/sims/penny-double/thumb.jpg",
  },
  {
    slug: "human-tower",
    title: "What if everyone stood on each other's shoulders?",
    hook: "Stack people 1.4 metres at a time and watch the tower pass Big Ben, space, the Moon and the Sun.",
    thumb: "/sims/human-tower/thumb.jpg",
  },
  {
    slug: "paper-fold",
    title: "Fold paper 42 times and it reaches the Moon",
    hook: "Every fold doubles the thickness. Watch one sheet pass a skyscraper, space, the Moon and the Sun.",
    thumb: "/sims/paper-fold/thumb.jpg",
  },
  {
    slug: "money-stack",
    title: "What if you earned $1 every second?",
    hook: "Stack a bill every second and watch your money pass Big Ben, Everest, space and the Moon.",
    thumb: "/sims/money-stack/thumb.jpg",
  },
];

export const simPath = (s: Sim) => `/sims/${s.slug}`;
