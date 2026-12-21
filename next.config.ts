import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // 로컬 검수에서 다른 폴더로 빌드해야 할 때를 위한 탈출구. 배포 환경에서는 기본값(.next)을 씁니다.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
