import type { Metadata } from "next";
import Link from "next/link";
import { meta } from "@/lib/data";
import { absUrl } from "@/lib/site";
import { DATA_NOTE, n } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "전기차 충전 요금 확인 방법 — 회원가·비회원가, 운영기관별 비교",
  description:
    "전기차 충전 요금이 운영기관·회원 구분·충전 속도에 따라 달라지는 이유와 무공해차 통합누리집에서 요금을 비교하는 방법, 충전소에서 실제 결제 금액을 확인하는 방법을 정리했습니다.",
  alternates: { canonical: "/guide/cost" },
};

export default function CostGuidePage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", href: absUrl("/") },
          { name: "이용 가이드", href: absUrl("/guide") },
          { name: "요금 확인 방법", href: absUrl("/guide/cost") },
        ])}
      />
      <Breadcrumb
        items={[{ name: "홈", href: "/" }, { name: "이용 가이드", href: "/guide" }, { name: "요금 확인 방법" }]}
      />

      <h1 className="mt-3 text-[25px] font-extrabold leading-tight text-deep-900 sm:text-[33px]">
        전기차 충전 요금 확인 방법
        <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
          같은 충전소도 회원 여부에 따라 금액이 다릅니다
        </span>
      </h1>

      <div className="prose-ko mt-6 space-y-3 text-[15px]">
        <p>
          전기차 충전 요금은 운영기관, 회원·비회원 구분, 충전 속도(급속·완속), 계절·시간대에 따라 달라집니다. 공공데이터에는
          요금 항목이 없어 이 사이트는 충전소의 위치와 충전기 구성 정보만 제공하고, 요금은 표시하지 않습니다.
        </p>

        <h2>요금이 달라지는 이유</h2>
        <ul>
          <li>
            <strong>운영기관</strong>: 전국 {n(meta.stations)}곳의 충전소를 여러 운영기관이 나눠 운영합니다. 기관마다
            요금표와 회원 혜택이 다릅니다.
          </li>
          <li>
            <strong>회원·비회원</strong>: 회원카드나 앱으로 결제하면 낮은 회원가가 적용되는 경우가 많습니다.
          </li>
          <li>
            <strong>충전 속도</strong>: 급속은 완속보다 단가가 높은 대신 짧은 시간에 충전할 수 있습니다.
          </li>
          <li>
            <strong>설치 지원</strong>: 지자체·환경부 보조로 설치된 충전기는 운영 주체에 따라 요금이 다를 수 있습니다.
          </li>
        </ul>

        <h2>요금을 비교하는 방법</h2>
        <ol>
          <li>
            무공해차 통합누리집(ev.or.kr)의 ‘충전 요금 비교’에서 충전 속도와 회원 구분을 고르면 운영기관별 요금을 한 화면에서
            비교할 수 있습니다.
          </li>
          <li>자주 쓰는 운영기관 앱을 설치하면 해당 충전소의 실제 결제 금액과 회원 할인을 확인할 수 있습니다.</li>
          <li>충전기 화면에 표시되는 단가와 충전량을 확인해 예상 금액을 계산합니다.</li>
        </ol>

        <h2>충전 비용을 줄이는 팁</h2>
        <ul>
          <li>집이나 사무실에서는 완속 충전을 쓰고, 급속은 이동 중 보충용으로만 사용합니다.</li>
          <li>가능하면 회원카드를 만들어 회원가를 적용받습니다.</li>
          <li>심야 시간대 할인이나 정액 요금제가 있는지 운영기관 앱에서 확인합니다.</li>
          <li>완충 후 오래 주차하면 주차 요금이 붙을 수 있으니 충전이 끝나면 바로 이동합니다.</li>
        </ul>

        <h2>주차료는 별도입니다</h2>
        <p>
          충전 요금과 주차료는 별개입니다. 공영주차장은 주차 요금이 함께 부과되는 경우가 많고, 마트·호텔·아파트 단지는
          구매·투숙·입주 조건에 따라 다릅니다. 공공데이터에 주차료 정보는 없으므로 시설 안내를 확인하세요.
        </p>
      </div>

      <AdSlot slot="guide-bottom" />

      <p className="mt-8 text-[14px] text-ink-700">
        <Link href="/guide" className="font-semibold text-deep-900 underline">
          이용 가이드로 돌아가기
        </Link>
        {" · "}
        <Link href="/theme/fast" className="font-semibold text-deep-900 underline">
          전국 급속 충전소 보기
        </Link>
      </p>
      <p className="mt-4 rounded-xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">{DATA_NOTE}</p>
    </div>
  );
}
