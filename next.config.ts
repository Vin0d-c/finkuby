import type { NextConfig } from "next";

/** Project site URL: https://<user>.github.io/finkuby/ */
const repoName = "finkuby";
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Phone testing over LAN (`http://192.168.x.x:3000`) needs the IP allowlisted
  // or Next blocks /_next dev resources → "Network Error" + dead client JS.
  allowedDevOrigins: ["192.168.29.244"],
  ...(isGithubPages
    ? {
        basePath: `/${repoName}`,
        assetPrefix: `/${repoName}/`,
      }
    : {}),
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  // Cache Components / PPR are incompatible with `output: "export"`.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
