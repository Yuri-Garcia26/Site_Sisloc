import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    // Export estático não tem otimizador: AVIF/WebP saem de `npm run images`.
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [360, 640, 828, 1080, 1440, 1920],
    imageSizes: [96, 256, 384],
  },
};

export default nextConfig;
