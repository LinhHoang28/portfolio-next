import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // XOÁ 2 dòng cacheComponents và partialPrefetching
  // (tính năng cache nâng cao, buổi này chưa dùng)
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;