import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getAllowedDevOrigins } from "../../packages/softsurgery-abstractions/scripts/allowed-dev-origins";

const dir = path.dirname(fileURLToPath(import.meta.url));
const monorepoRoot = path.resolve(dir, "../..");

const nextConfig: NextConfig = {
  allowedDevOrigins: getAllowedDevOrigins([
    "app-dev.reborngig.live",
    "api-dev.reborngig.live",
    "landing-dev.reborngig.live",
  ]),
  transpilePackages: [
    "@softsurgery/chat-materials",
    "@softsurgery/map-materials",
    "@softsurgery/storage-consumer",
    "@softsurgery/ui",
    "@softsurgery/components",
    "@softsurgery/form-builder",
    "@softsurgery/datatable-builder",
    "@softsurgery/hooks",
    "@softsurgery/contexts",
    "@softsurgery/lib",
    "@softsurgery/template",
    "@softsurgery/um",
    "i18n",
  ],
  reactStrictMode: true,
  agentRules: false,
  outputFileTracingRoot: monorepoRoot,
  output: "standalone",
  turbopack: {
    root: monorepoRoot,
  },
};

export default nextConfig;
