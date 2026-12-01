import type { Metadata } from "next";
import Link from "next/link";
import { meta } from "@/lib/data";
import { SITE } from "@/lib/site";
import { n } from "@/lib/text";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "서비스 소개와 데이터 출처",
  description:
    "전기차찾기는 한국환경공단 전국전기차충전소표준데이터를 정리해 전국 전기차 충전소를 보여 주는 정보 서비스입니다. 수록 범위와 출처, 갱신 기준일을 안내합니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "서비스 소개" }]} />
      <h1 className="mt-3 text-[26px] font-extrabold text-deep-900 sm:text-[32px]">서비스 소개</h1>

      <div className="prose-ko mt-5 space-y-3 text-[15px]">
        <p>
          {SITE.name}는 전국 전기차 충전소를 시·도와 시·군·구, 충전 속도와 시설 종류별로 찾아볼 수 있게 정리한 정보
          서비스입니다. 충전소마다 주소, 운영기관, 충전기 구성(급속·완속), 최대 출력, 커넥터 종류, 이용 가능 시간을
          보여 주고 네이버지도·카카오맵 길찾기로 연결합니다.
        </p>
        <p>
          충전 사업자가 아니며 충전을 중개하거나 요금을 받지 않습니다. 요금·회원 혜택·실시간 사용 가능 여부는 운영기관
          안내를 따릅니다.
        </p>

        <h2>데이터 출처</h2>
        <ul>
          <li>
            <strong>{meta.sourcePrimary}</strong> — 공공데이터포털 파일데이터(15119741), 기준일 {meta.sourcePrimaryDate}.
            충전기 1기 단위 {n(meta.rawChargers)}행을 충전소 단위로 묶었습니다.
          </li>
          <li>
            <strong>{meta.sourceSecondary}</strong> — 공공데이터포털 파일데이터(15039545), 기준일 {meta.sourceSecondaryDate}.
            이름이 일치하는 {n(meta.enrichedKepco)}곳에 위치 좌표와 이용 가능 시간, 연락처를 덧붙이는 데 사용했습니다.
          </li>
        </ul>

        <h2>수록 범위</h2>
        <p>
          전체 {n(meta.rawChargers)}기 가운데 입주민 전용·직원 전용 등 이용이 제한된 {n(meta.restrictedChargers)}기를
          제외한 공용 충전기 {n(meta.chargers)}기를 충전소 {n(meta.stations)}곳으로 정리했습니다. 급속 {n(meta.fast)}기,
          완속 {n(meta.slow)}기, 100kW 이상 {n(meta.ultra)}기이며 {meta.sidoCount}개 시·도 {meta.sigunguCount}개
          시·군·구를 다룹니다.
        </p>
        <p>
          시·도 명칭은 2026년 행정 명칭에 맞춰 강원특별자치도·전북특별자치도·전남광주통합특별시로 표기하고, 원본 주소의
          옛 지명은 그대로 두었습니다.
        </p>

        <h2>한계</h2>
        <p>
          충전 인프라가 빠르게 늘어 기준일 이후 신설·철거된 충전소는 반영되지 않았을 수 있습니다. 충전기 고장·점검처럼
          지금의 상태는 담겨 있지 않으므로, 방문 전 무공해차 통합누리집 통합 지도나 운영기관 앱에서 실시간 상태를 확인하는
          것이 가장 정확합니다.
        </p>

        <h2>함께 쓰는 공공데이터 지도</h2>
        <ul>
          <li>
            <a href={SITE.hub.url} className="font-semibold text-deep-900 underline">
              {SITE.hub.name}
            </a>{" "}
            — {SITE.hub.note}
          </li>
          {SITE.siblings.map((s) => (
            <li key={s.url}>
              <a href={s.url} className="font-semibold text-deep-900 underline">
                {s.name}
              </a>{" "}
              — {s.desc}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-8 text-[14px] text-ink-700">
        <Link href="/guide" className="font-semibold text-deep-900 underline">
          이용 가이드 보기
        </Link>
        {" · "}
        <Link href="/" className="font-semibold text-deep-900 underline">
          충전소 찾기
        </Link>
      </p>
    </div>
  );
}
