import type { NextConfig } from "next";
import path from "node:path";

// Fully static: `next build` writes the site to ./out, which GitHub Pages serves as is.
const config: NextConfig = {
  output: "export",
  outputFileTracingRoot: path.resolve(__dirname),
  images: { unoptimized: true },
};
export default config;
