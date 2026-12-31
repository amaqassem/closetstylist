// next.config.mjs - Next.js configuration (ES Module)
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@supabase/supabase-js'],
};

export default nextConfig;
