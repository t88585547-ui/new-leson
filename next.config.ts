import type { NextConfig } from "next";
import { party } from "./src/data/party";

const nextConfig: NextConfig = {
  // Small, self-contained server bundle for Docker (.next/standalone)
  output: "standalone",
  outputFileTracingIncludes: {
    "/members/*/opengraph-image*": [
      "./src/fonts/noto-sans-thai-share.ttf",
      "./src/fonts/NotoSansThai-OFL.txt",
    ],
  },
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  async redirects() {
    return party.members.flatMap(({ legacySlug, slug }) => {
      const legacyList = Array.isArray(legacySlug) ? legacySlug : legacySlug ? [legacySlug] : [];
      const encodedDest = encodeURIComponent(slug);
      return legacyList.flatMap((oldSlug) =>
        [...new Set([oldSlug, encodeURIComponent(oldSlug)])].flatMap((srcSlug) =>
          ["", "/opengraph-image"].map((suffix) => ({
            source: `/members/${srcSlug}${suffix}`,
            destination: `/members/${encodedDest}${suffix}`,
            permanent: true,
          })),
        ),
      );
    });
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
