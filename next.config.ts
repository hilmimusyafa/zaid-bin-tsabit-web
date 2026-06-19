import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "drive.google.com",
      },
    ],
  },
};

module.exports = {
  allowedDevOrigins: ['heterophoric-meanderingly-clarisa.ngrok-free.dev'],
}

export default nextConfig;
