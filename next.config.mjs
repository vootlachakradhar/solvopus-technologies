/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Allow larger server action body sizes for file uploads (10MB + overhead).
    serverActions: { bodySizeLimit: "12mb" },
  },
};

export default nextConfig;
