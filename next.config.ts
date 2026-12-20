import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // Dev-only: allows LAN devices to access Next.js dev endpoints; ignored in production.
  allowedDevOrigins: ["192.168.1.*"],

  // AFTER CONNECTING TO MY OWN CDN (Clouflare R2) OR HOSTING IMAGES LOCALLY, REMOVE THE BELOW BLOCK.(listing images from external sources is not recommended for production)
  // REMOVE THE BELOW BLOCK IF YOU ARE NOT USING IMAGES FROM EXTERNAL SOURCES AND AFTER CONNECTING TO MY OWN CDN OR HOSTING IMAGES LOCALLY. THIS IS TO ALLOW NEXT.JS TO LOAD IMAGES FROM EXTERNAL SOURCES.
  images: {
    remotePatterns: [{
      protocol: "https",
      hostname: "encrypted-tbn0.gstatic.com",
      port: "",
      pathname: "/images",
    }],
  },
};

export default nextConfig;
