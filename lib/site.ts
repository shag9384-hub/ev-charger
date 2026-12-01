export const SITE = {
  name: "전기차찾기",
  title: "전기차찾기 — 전국 전기차 충전소 급속·완속 찾기",
  description:
    "전국 전기차 충전소 3만 3,954곳, 공용 충전기 9만 8,481기를 시·도·시·군·구별로 정리했습니다. 급속·완속 구분, 충전기 출력, 커넥터 타입, 운영기관, 이용 가능 시간과 지도 길찾기를 한눈에 확인하세요.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://ev.gonggongmap.com",
  // 구글 애드센스 게시자 ID — 환경변수를 따로 설정하지 않아도 계정 기본값을 쓴다.
  adsenseId: process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-6276301031742679",
  // 광고 단위(AdSlot)는 실제 광고 슬롯 ID를 넣을 때까지 렌더링하지 않는다.
  adsenseUnitClient: process.env.NEXT_PUBLIC_ADSENSE_UNIT_CLIENT || "",
  repo: "https://github.com/shag9384-hub/ev-charger",
  sourceName: "한국환경공단 전국전기차충전소표준데이터",
  hub: {
    name: "공공맵",
    url: "https://gonggongmap.com",
    note: "공공데이터로 만든 생활 지도 모음",
  },
  siblings: [
    { name: "달빛찾기", desc: "달빛어린이병원 야간·휴일 소아 진료", url: "https://dalbit.gonggongmap.com" },
    { name: "무료주차찾기", desc: "전국 무료 공영주차장", url: "https://parking.gonggongmap.com" },
    { name: "약국찾기", desc: "심야·공휴일 운영 약국", url: "https://pharmacy.gonggongmap.com" },
  ],
};

export function absUrl(path = "/"): string {
  return SITE.url + (path.startsWith("/") ? path : "/" + path);
}

export function naverMapUrl(name: string, address: string): string {
  return `https://map.naver.com/p/search/${encodeURIComponent(`${name} ${address}`)}`;
}

export function kakaoMapUrl(name: string, address: string): string {
  return `https://map.kakao.com/link/search/${encodeURIComponent(`${name} ${address}`)}`;
}

export function directionsUrl(name: string, lat: number | null, lng: number | null, address: string): string {
  if (lat && lng) return `https://map.kakao.com/link/to/${encodeURIComponent(name)},${lat},${lng}`;
  return kakaoMapUrl(name, address);
}
