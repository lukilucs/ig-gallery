import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.cdninstagram.com', 
        port: '',
        pathname: '/v/**',
      },
      {
        protocol: 'https',
        hostname: 'instagram.com',
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
