/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['192.168.0.102', '192.168.0.140'],
  turbopack: {
    root: __dirname,
  },
};

module.exports = nextConfig;
