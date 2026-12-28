import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Waitlist emails already sent link to /unsubscribe here, a page this site
  // never had. The personal site has it, for the same list. The address in the
  // query string is carried across.
  async redirects() {
    return [
      {
        source: "/unsubscribe",
        destination: "https://www.deepadalja.com/unsubscribe",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
