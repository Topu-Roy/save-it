import type { NextConfig } from "next";
import "./src/env.js";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "ovgzga2ah9.ufs.sh",
        pathname: "/f/**",
      },
    ],
  },
};

export default nextConfig;
