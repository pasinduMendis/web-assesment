/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.finnhub.io" },
      { protocol: "https", hostname: "**.cnbcfm.com" },
      { protocol: "https", hostname: "**.bloomberglp.com" }, 
    ],
  },
};

export default nextConfig;
