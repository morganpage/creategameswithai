import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  // Short links for video descriptions. Temporary (307) so a link can be repointed later.
  async redirects() {
    return [
      {
        source: "/money",
        destination: "/sims/money-stack?utm_source=youtube&utm_medium=video&utm_campaign=money-stack",
        permanent: false,
      },
      {
        source: "/fold",
        destination: "/sims/paper-fold?utm_source=youtube&utm_medium=video&utm_campaign=paper-fold",
        permanent: false,
      },
      {
        source: "/tower",
        destination: "/sims/human-tower?utm_source=youtube&utm_medium=video&utm_campaign=human-tower",
        permanent: false,
      },
      {
        source: "/penny",
        destination: "/sims/penny-double?utm_source=youtube&utm_medium=video&utm_campaign=penny-double",
        permanent: false,
      },
      {
        source: "/rice",
        destination: "/sims/rice-chessboard?utm_source=youtube&utm_medium=video&utm_campaign=rice-chessboard",
        permanent: false,
      },
      {
        source: "/pyramid",
        destination: "/sims/great-pyramid?utm_source=youtube&utm_medium=video&utm_campaign=great-pyramid",
        permanent: false,
      },
      {
        source: "/ai",
        destination: "/sims/ai-computer?utm_source=youtube&utm_medium=video&utm_campaign=ai-computer",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
