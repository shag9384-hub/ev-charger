import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

// 구글 서치콘솔·네이버 서치어드바이저 소유확인 — 환경변수 없이도 항상 출력되도록 기본값을 함께 둔다
const GOOGLE_SITE_VERIFICATIONS = Array.from(
  new Set(
    ["L9H3yyiSvBU74Wcs2WPfZPKk6NVMZ0nSxYdr_k-RsHE", process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION].filter(
      (value): value is string => Boolean(value && value.trim())
    )
  )
);

const NAVER_SITE_VERIFICATIONS = Array.from(
  new Set(
    ["fcfda7a58f51cd04f2a677a46394044dd9bf75e9", process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION].filter(
      (value): value is string => Boolean(value && value.trim())
    )
  )
);

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "전기차 충전소",
    "전기차 충전소 찾기",
    "급속 충전소",
    "완속 충전소",
    "초급속 충전소",
    "전기차 충전기",
    "충전소 지도",
    "DC콤보",
    "차데모",
    "고속도로 휴게소 충전소",
    "아파트 전기차 충전",
  ],
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: {
    ...(GOOGLE_SITE_VERIFICATIONS.length ? { google: GOOGLE_SITE_VERIFICATIONS } : {}),
    ...(NAVER_SITE_VERIFICATIONS.length ? { other: { "naver-site-verification": NAVER_SITE_VERIFICATIONS } } : {}),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      {/* 애드센스 소유확인·광고 스크립트는 크롤러가 실제 HTML <head>에서 읽어야 하므로
          next/script(afterInteractive) 대신 <head> 안의 일반 태그로 출력한다. */}
      <head>
        <meta name="google-adsense-account" content={SITE.adsenseId} />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseId}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-deep-900 focus:px-4 focus:py-2 focus:text-white"
        >
          본문 바로가기
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
