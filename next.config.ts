import type { NextConfig } from "next";

// When deploying to a GitHub Pages project URL (no custom domain),
// set NEXT_PUBLIC_BASE_PATH=/patrick-everman-site in the build env.
// When a custom domain is configured, remove that env var — basePath becomes "".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath,
};

export default nextConfig;
