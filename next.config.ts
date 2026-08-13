import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local agent media is large / sometimes GIF — avoid optimizer thrash in dev.
    qualities: [75, 88, 90, 92, 95, 100],
  },
};

export default nextConfig;
