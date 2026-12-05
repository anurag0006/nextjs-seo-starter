/** @type {import('next').NextConfig} */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.acmestudio.example").replace(/\/$/, "");
const PRODUCTION_HOST = new URL(SITE_URL).host;

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  // One URL per page: /about, never /about/ (trailing-slash duplicates split ranking signals).
  trailingSlash: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Keep preview deployments, staging and raw hosting domains out of the index.
      // Any request whose Host is not the production host gets noindex.
      {
        source: "/:path*",
        missing: [{ type: "host", value: PRODUCTION_HOST }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async redirects() {
    return [
      // Example: keep old URLs working after a rename (301 passes ranking signals).
      { source: "/blogs", destination: "/blog", permanent: true },
    ];
  },
};

module.exports = nextConfig;
