/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/products/get-my-parking", destination: "/products/pts-parking", permanent: true },
      {
        source: "/accesscontrol/securekey",
        destination: "/accesscontrol/comelit-pac",
        permanent: true,
      },
      {
        source: "/products/scheidt-bachmann",
        destination: "/products/pts-parking",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.imgur.com" },
      { protocol: "https", hostname: "source.unsplash.com" },
    ],
  },
};

module.exports = nextConfig;
