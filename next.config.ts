import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // basePath: '/your-repo-name', // Add this if deploying to /repo-name/
};

export default nextConfig;
