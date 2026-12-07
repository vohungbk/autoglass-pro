import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 is the default for photos. 90 is for the large hero photo, where compression shows most.
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
