/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["sharp", "@imgly/background-removal-node", "onnxruntime-node"],
  },
};
export default nextConfig;