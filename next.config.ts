import type { NextConfig } from "next";

const fileBaseUrl = process.env.COSPREAD_FILE_BASE_URL;
const fileHostname = fileBaseUrl ? new URL(fileBaseUrl).hostname : undefined;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: fileHostname
      ? [{ protocol: "https", hostname: fileHostname }]
      : [],
  },
};

export default nextConfig;
