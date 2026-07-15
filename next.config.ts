import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Μπαίνει κατευθείαν εδώ, όχι μέσα σε experimental!
  allowedDevOrigins: ["192.168.1.15"],
};

export default nextConfig;