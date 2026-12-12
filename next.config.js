const { withPayload } = require('@payloadcms/next/withPayload');
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  images: {
    // TEMPORARY: the Vercel Hobby image quota is used up, so optimized images
    // fail with 402 until it resets. Serve originals directly (Supabase/public)
    // until then. Remove this line after the reset to turn optimization back on.
    unoptimized: true,
    // Keep processed images for 31 days. Next 15 defaults to 60 seconds and
    // Supabase sends max-age=3600, so Vercel re-processed every image hourly.
    minimumCacheTTL: 2678400,
    // Fewer widths and a single quality = fewer variants per image.
    formats: ['image/webp'],
    deviceSizes: [640, 1080, 1920],
    imageSizes: [128, 384],
    qualities: [75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
};

module.exports = withPayload(nextConfig);
