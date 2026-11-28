import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/feed", destination: "/writing", permanent: true },
      { source: "/feed/:slug", destination: "/writing/:slug", permanent: true },
      { source: "/f/:slug", destination: "/writing/:slug", permanent: true },
      {
        source: "/music",
        destination: "/crafts/record-player",
        permanent: true,
      },
      { source: "/details", destination: "/crafts", permanent: true },
      ...["desert", "rope", "ascii-record-player", "characters-not-pixels"].map(
        (slug) => ({
          source: `/crafts/${slug}`,
          destination: "/crafts/ascii",
          permanent: true,
        }),
      ),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
    ];
  },
  outputFileTracingIncludes: {
    "/opengraph-image": ["./assets/fonts/**"],
    "/now/opengraph-image": ["./assets/fonts/**"],
    "/work/[slug]/opengraph-image": ["./assets/fonts/**", "./public/icons/**"],
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "is1-ssl.mzstatic.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "placehold.co" },
    ],
  },
};

export default nextConfig;
