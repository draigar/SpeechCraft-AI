import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "localhost:3000",
    "127.0.0.1:3000",
    "*.ngrok-free.app",
    "*.ngrok.app",
    "518f-102-219-155-3.ngrok-free.app",
  ],
};

export default nextConfig;
