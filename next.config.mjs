/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/media/:path*",
        headers: [{
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        }],
      },
      {
        source: "/game/songs/:path*",
        headers: [{
          key: "Cache-Control",
          value: "public, max-age=86400, stale-while-revalidate=604800",
        }],
      },
    ];
  },
};

export default nextConfig;
