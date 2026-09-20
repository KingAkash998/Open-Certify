import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typedRoutes: false,
  typescript:{
    ignoreBuildErrors : true,
  },
};

export default nextConfig;
