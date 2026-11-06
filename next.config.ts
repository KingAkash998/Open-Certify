import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['192.168.8.100'],
  typedRoutes: false,
  typescript:{
    ignoreBuildErrors : true,
  },
};

export default nextConfig;
