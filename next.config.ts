import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/menu.html", destination: "/menu", permanent: true },
      { source: "/gallery.html", destination: "/gallery", permanent: true },
    ];
  },
};

export default nextConfig;
