import type { NextConfig } from "next";

const home = (source: string) => ({ source, destination: "/", permanent: false });

const nextConfig: NextConfig = {
  // Rendered with its own React reconciler in the /cv.pdf route; keep it out of the bundle
  serverExternalPackages: ["@react-pdf/renderer"],
  experimental: {
    viewTransition: true,
  },
  // The chat home replaced the classic pages. Old links lead to it on the live site;
  // locally the old pages still open. Not permanent: /work comes back with the case studies.
  redirects: async () =>
    process.env.NODE_ENV === "production"
      ? ["/about", "/projects", "/contact", "/easter-egg", "/work/:slug", "/work/:slug/draft"].map(home)
      : [],
};

export default nextConfig;
