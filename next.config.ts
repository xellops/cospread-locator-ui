import type { NextConfig } from "next";

const fileBaseUrl = process.env.NEXT_PUBLIC_COSPREAD_FILE_BASE_URL;
const fileHostname = fileBaseUrl ? new URL(fileBaseUrl).hostname : undefined;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: fileHostname
      ? [{ protocol: "https", hostname: fileHostname }]
      : [],
  },
};

export default nextConfig;
