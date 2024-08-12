/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    MART_SERVER_ACCOUNT: process.env.MART_SERVER_ACCOUNT,
    MART_SERVER_AUTH: process.env.MART_SERVER_AUTH,
    DEVELOMENT : process.env.DEVELOMENT
  },
};

export default nextConfig;
