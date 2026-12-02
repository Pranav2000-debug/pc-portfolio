import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Next's agent rules live in CLAUDE.md instead of a generated AGENTS.md block.
  agentRules: false,
};

export default nextConfig;
