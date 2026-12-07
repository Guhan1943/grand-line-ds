import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Use the TypeScript API in constrained runners that cannot capture output
    // from detached TypeScript CLI subprocesses.
    useTypeScriptCli: false,
  },
};

export default nextConfig;
