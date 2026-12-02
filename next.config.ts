import type { NextConfig } from "next";

const isGhPages = process.env.GITHUB_ACTIONS === "true";
const basePath = isGhPages ? "/projeto-Cbb" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: isGhPages ? "/projeto-Cbb/" : "",
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
