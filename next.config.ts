import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // workshop.miandari.dev is a short alias for the workshop page. Not
        // permanent, so browsers don't cache it if the alias changes later.
        source: "/:path*",
        has: [{ type: "host", value: "workshop.miandari.dev" }],
        destination: "https://miandari.dev/utsc-ai-coding-workshop/:path*",
        permanent: false,
      },
      {
        source: "/claim-tailoring",
        destination: "/claim_tailoring",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    // The paper page is a static page in public/claim_tailoring/ (its own
    // HTML, CSS and scripts); public/claim_tailoring_2/ is an alternative
    // version, kept for feedback.
    return [
      { source: "/claim_tailoring", destination: "/claim_tailoring/index.html" },
      { source: "/claim_tailoring_2", destination: "/claim_tailoring_2/index.html" },
    ];
  },
};

export default nextConfig;
