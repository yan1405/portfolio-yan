import type { NextConfig } from "next";

// Exportação estática: o site é uma página única, sem servidor.
// A Vercel publica a pasta `out/` gerada pelo build.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
