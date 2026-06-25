import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["*.replit.dev", "*.replit.app", "*.spock.replit.dev"],
};

export default nextConfig;
