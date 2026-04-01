import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ['images.unsplash.com', 'plus.unsplash.com', 'picsum.photos', 'orangetype-avatar.s3.ap-south-1.amazonaws.com'],
  },
  // async rewrites() {
  //   return [
  //     {
  //       source: '/api/:path*',
  //       destination: 'http://localhost:5555/:path*',
  //     },
  //   ]
  // },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.orangetype.in',
          },
        ],
        destination: 'https://orangetype.in/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
