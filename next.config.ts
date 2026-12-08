import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  devIndicators: false,
  partialPrefetching: true,
  images: {
    qualities: [75, 90],
    // WebP only: encodes several times faster than AVIF on a cold cache, near-identical size on these soft photos
    formats: ["image/webp"],
    // sources are at most 2560 wide; no 3072 variants
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
    // browsers keep optimized photos for 31 days instead of revalidating on every visit
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [{ source: "/photo/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
