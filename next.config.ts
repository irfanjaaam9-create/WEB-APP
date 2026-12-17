import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Contact form accepts one attachment up to 8 MB (drawings, quotations, photos)
    serverActions: { bodySizeLimit: '9mb' },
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
