import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // API の実行に使わないファイルを、本番のサーバーに含めない。
  // Prisma の仕組みの都合でプロジェクト全体が含まれてしまうため、.env などを名指しで外す
  outputFileTracingExcludes: {
    '/api/**': [
      './.env*',
      './.github/**',
      './__tests__/**',
      './coverage/**',
      './docs/**',
      './openapi/**',
      './public/**',
      './screenshots/**',
      './scripts/**',
      './src/app/**',
      './package-lock.json',
      './tsconfig.tsbuildinfo',
    ],
  },
  // アプリ（iOS・Android）から API を呼べるようにする。認証は Authorization ヘッダーのトークンで行う
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, PATCH, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
    ];
  },
};

export default nextConfig;
