import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a test build go to a separate folder (NEXT_DIST_DIR=.next-check) without disturbing `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // The live site's fleet URL now points at the dedicated Fleet Maintenance page.
  async redirects() {
    return [{ source: "/services/fleet-servicing-repairs", destination: "/fleet-maintenance", permanent: true }];
  },
};

export default nextConfig;
