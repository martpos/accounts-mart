/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    MART_SERVER_ACCOUNT: process.env.MART_SERVER_ACCOUNT,
  },
};

export default nextConfig;
