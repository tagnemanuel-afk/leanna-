import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Next would otherwise write an AGENTS.md file on every start.
  agentRules: false,
  turbopack: { root: __dirname },
};

export default nextConfig;
