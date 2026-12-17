/** @type {import('next').NextConfig} */
const financeOrigin = process.env.FINANCE_ORIGIN;

const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
  async rewrites() {
    if (!financeOrigin) return [];
    return [
      { source: "/finance", destination: `${financeOrigin}/finance` },
      { source: "/finance/:path*", destination: `${financeOrigin}/finance/:path*` },
    ];
  },
};

export default nextConfig;
