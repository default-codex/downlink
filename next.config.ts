import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";
const repoName = "downlink";

const nextConfig: NextConfig = {
  output: "export",

  basePath: isProduction ? `/${repoName}` : "",

  assetPrefix: isProduction ? `/${repoName}/` : "",

  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  experimental: {
    agentFeedback: true,
  },

  reactCompiler: true,
};

export default nextConfig;
