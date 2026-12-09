/** @type {import('next').NextConfig} */
const year = "public, max-age=31536000, immutable";
const nextConfig = {
  images: { unoptimized: true }, // no /_next/image transformations (Vercel quota)
  reactStrictMode: true,
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: year }] },
      { source: "/logos/:path*", headers: [{ key: "Cache-Control", value: year }] },
      { source: "/downloads/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
    ];
  },
};
export default nextConfig;
