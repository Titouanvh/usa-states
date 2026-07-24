import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique pour GitHub Pages (hébergement 100% statique)
  output: "export",
  // Préfixe imposé par l'URL GitHub Pages : https://titouanvh.github.io/usa-states/
  basePath: "/usa-states",
  trailingSlash: true,
  distDir: "out",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
