import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  // Pages removed in the website-first refocus: send old links somewhere useful.
  async redirects() {
    return [
      { source: "/industries", destination: "/services", permanent: true },
      { source: "/industries/:slug", destination: "/services", permanent: true },
      { source: "/case-studies", destination: "/work", permanent: true },
      {
        source: "/templates/invoice-finance-tracker",
        destination: "/templates/personal-finance-management-system",
        permanent: true,
      },
      // /work/:slug are live project profile pages now.
    ];
  },
};

export default nextConfig;
