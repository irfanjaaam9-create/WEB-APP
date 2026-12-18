import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [new URL('https://res.cloudinary.com/**')],
    minimumCacheTTL: 2678400, // 31 days; /media photos rarely change
  },
  experimental: {
    // Contact form accepts one attachment up to 8 MB (drawings, quotations, photos)
    serverActions: { bodySizeLimit: '9mb' },
  },
  async headers() {
    return [
      {
        // Photos and videos are re-used on every page; let browsers and the CDN keep them for a week.
        source: '/media/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/machinery', destination: '/equipment', permanent: true },
      { source: '/machinery/pallet-making', destination: '/equipment/wood-pallet-machines', permanent: true },
      { source: '/machinery/biomass-pellet', destination: '/equipment/biomass-pellet-lines', permanent: true },
      { source: '/machinery/:slug', destination: '/equipment/:slug', permanent: true },
      { source: '/equipment/pallet-making', destination: '/equipment/wood-pallet-machines', permanent: true },
      { source: '/equipment/biomass-pellet', destination: '/equipment/biomass-pellet-lines', permanent: true },
    ];
  },
};

export default nextConfig;
