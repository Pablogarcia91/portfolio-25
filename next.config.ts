import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Rendered with its own React reconciler in the /cv.pdf route; keep it out of the bundle
  serverExternalPackages: ["@react-pdf/renderer"],
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
