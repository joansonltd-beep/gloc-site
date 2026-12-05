import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow optimizing images served from the Sanity asset CDN.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  async headers() {
    // Baseline protective headers for every response. Deliberately conservative:
    // these govern framing, MIME sniffing, referrer and browser features only,
    // so they add real protection without touching script, style, image or font
    // loading (gtag, Sanity and Google Fonts keep working untouched).
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Block external framing (clickjacking) while allowing the Sanity
          // studio to preview the site from the same origin.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/assets/:path*", destination: "/protect", permanent: true },
      { source: "/survey.html", destination: "/survey", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // "Waiting for food?" QR splash (public/wait.html). Deliberately not
      // linked from anywhere on the site — reachable only via a direct link
      // (e.g. a printed QR code), so it's also kept out of the sitemap and
      // blocked from indexing in robots.ts.
      { source: "/wait", destination: "/wait.html" },
    ];
  },
};

export default nextConfig;
