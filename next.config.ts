import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 is the default for photos. 90 is for the large hero photo, where compression shows most.
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
  // The form handler is not a page and must never be indexed (FR-GLOBAL-051). Pages use the
  // robots meta tag instead (src/lib/seo.ts).
  async headers() {
    return [{ source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};

export default nextConfig;
