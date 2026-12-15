import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep full source maps in production builds only
  productionBrowserSourceMaps: true,
};

export default nextConfig;
