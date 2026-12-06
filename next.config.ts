import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // export estático não tem otimizador: usamos WebP pré-gerados (scripts/optimize-images.mjs)
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [640, 960, 1280, 1920],
    imageSizes: [256, 384],
  },
};

export default nextConfig;
