/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // WebP only — AVIF on-demand encode is slow (esp. cold cache / first visit).
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1280, 1600],
    imageSizes: [48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};
export default nextConfig;
