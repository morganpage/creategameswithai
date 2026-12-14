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
    ];
  },
};

export default nextConfig;
