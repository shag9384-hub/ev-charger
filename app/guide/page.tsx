import type { Metadata } from "next";
import Link from "next/link";
import { meta } from "@/lib/data";
import { absUrl } from "@/lib/site";
import { DATA_NOTE, LIVE_NOTE, homeFaq, n } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "전기차 충전 이용 가이드 — 급속·완속, 커넥터, 요금, 충전 예절",
  description:
    "처음 전기차를 충전한다면 급속과 완속의 차이, DC콤보·차데모 커넥터 종류, 충전 요금 확인 방법, 충전 절차와 예절, 고장 신고 방법까지 한 번에 확인하세요.",
  alternates: { canonical: "/guide" },
};

export default function GuidePage() {
  const faqs = homeFaq().slice(0, 5);
  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: "이용 가이드", href: absUrl("/guide") },
          ]),
          faqJsonLd(faqs),
        ]}
      />
      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "이용 가이드" }]} />

      <header className="mt-3">
        <h1 className="text-[26px] font-extrabold leading-tight text-deep-900 sm:text-[34px]">
          전기차 충전 이용 가이드
          <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
            급속·완속부터 커넥터, 요금, 충전 예절까지
          </span>
        </h1>
      </header>

      <nav aria-label="가이드 목차" className="mt-4 card p-4">
        <p className="text-[13px] font-bold text-deep-900">목차</p>
        <ol className="mt-1.5 grid gap-1 text-[13.5px] text-ink-700 sm:grid-cols-2">
          {[
            ["#speed", "1. 급속과 완속, 무엇이 다른가요"],
            ["#connector", "2. 커넥터 종류와 내 차 확인법"],
            ["#how", "3. 충전 절차 5단계"],
            ["#cost", "4. 요금은 어떻게 정해지나요"],
            ["#etiquette", "5. 충전 예절과 주차"],
            ["#trouble", "6. 충전이 안 될 때"],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} className="hover:text-deep-900 hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-[12.5px] text-ink-500">
          더 자세한 내용은 <Link href="/guide/connector" className="font-semibold text-deep-900 underline">커넥터 안내</Link>와{" "}
          <Link href="/guide/cost" className="font-semibold text-deep-900 underline">요금 안내</Link>에서 확인할 수 있습니다.
        </p>
      </nav>

      <div className="prose-ko mt-8 space-y-3 text-[15px]">
        <h2 id="speed">1. 급속과 완속, 무엇이 다른가요</h2>
        <p>
          급속 충전기는 직류(DC)로 50kW 이상의 전력을 보내 30~60분에 배터리의 80%까지 충전합니다. 완속 충전기는 교류(AC)로
          7~11kW를 보내 4~10시간이 걸립니다. 전국 공용 충전기 {n(meta.chargers)}기 가운데 급속은 {n(meta.fast)}기, 완속은{" "}
          {n(meta.slow)}기로 완속이 약 {Math.round((meta.slow / meta.chargers) * 100)}%를 차지합니다.
        </p>
        <table>
          <thead>
            <tr>
              <th>구분</th>
              <th>급속(DC)</th>
              <th>완속(AC)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>출력</td>
              <td>50kW ~ 350kW</td>
              <td>7kW ~ 11kW</td>
            </tr>
            <tr>
              <td>충전 시간</td>
              <td>30~60분에 80%</td>
              <td>4~10시간에 100%</td>
            </tr>
            <tr>
              <td>잘 맞는 상황</td>
              <td>장거리 이동 중 보충, 급할 때</td>
              <td>주차·업무·숙박 중 충전</td>
            </tr>
            <tr>
              <td>비용</td>
              <td>상대적으로 높음</td>
              <td>상대적으로 낮음</td>
            </tr>
          </tbody>
        </table>
        <p>
          급속은 80%를 넘으면 충전 속도가 급격히 떨어집니다. 장거리 이동에서는 20~30%가 남았을 때 80%까지 채우는 방식을
          반복하는 편이 전체 이동 시간을 줄여 줍니다.
        </p>

        <h2 id="connector">2. 커넥터 종류와 내 차 확인법</h2>
        <p>
          충전기와 차량의 커넥터가 맞아야 충전이 시작됩니다. 국내에 보급된 전기차는 대부분 DC콤보(CCS1)를 쓰고, 일부
          구형·수입 차량은 차데모를 사용합니다. 충전소 카드에 표시된 커넥터 구성을 보고 내 차와 겹치는지 확인하세요.
        </p>
        <ul>
          <li>DC콤보(CCS1): 국내 전기차 표준. 급속·완속 모두 대응</li>
          <li>차데모(CHAdeMO): 초기 보급 차량·일부 수입 차량</li>
          <li>AC3상·AC완속(5핀): 완속 충전 전용</li>
        </ul>
        <p>
          <Link href="/guide/connector" className="font-semibold text-deep-900 underline">
            커넥터 종류 자세히 보기
          </Link>
        </p>

        <h2 id="how">3. 충전 절차 5단계</h2>
        <ol>
          <li>충전소에 도착하면 주차 구획과 충전기 번호를 확인합니다.</li>
          <li>운영기관 앱이나 회원카드로 인증합니다. 비회원 결제를 지원하는 충전기도 있습니다.</li>
          <li>커넥터를 차량 충전구에 끝까지 밀어 넣고 잠금을 확인합니다.</li>
          <li>충전기 화면에서 충전 시작을 누르고, 충전량과 요금을 확인합니다.</li>
          <li>충전이 끝나면 앱에서 중지한 뒤 커넥터를 빼고 차량을 이동합니다.</li>
        </ol>

        <h2 id="cost">4. 요금은 어떻게 정해지나요</h2>
        <p>
          충전 요금은 운영기관, 회원·비회원 구분, 충전 속도(급속·완속), 시간대에 따라 다릅니다. 같은 운영기관이라도
          지자체 보조로 설치된 충전기는 요금이 다를 수 있습니다. 공공데이터에는 요금 항목이 없어 이 사이트에는 표시하지
          않습니다.
        </p>
        <p>
          무공해차 통합누리집의 충전요금 비교 페이지에서 운영기관별 회원가·비회원가를 한 번에 비교할 수 있고, 각 운영기관
          앱에서 실제 결제 금액을 확인할 수 있습니다.{" "}
          <Link href="/guide/cost" className="font-semibold text-deep-900 underline">
            요금 확인 방법 자세히 보기
          </Link>
        </p>

        <h2 id="etiquette">5. 충전 예절과 주차</h2>
        <ul>
          <li>충전이 끝나면 바로 이동합니다. 완충 후 장시간 주차하면 과태료나 주차 요금이 부과될 수 있습니다.</li>
          <li>충전기 앞 대기 차량이 있으면 순서를 지키고, 충전 중임을 알 수 있게 표시해 둡니다.</li>
          <li>주차 요금은 시설 정책을 따릅니다. 공영주차장은 유료인 경우가 많고, 마트·호텔은 이용 조건이 있습니다.</li>
          <li>충전기와 케이블을 거칠게 다루지 말고, 사용 후 케이블을 원래 자리에 걸어 둡니다.</li>
        </ul>

        <h2 id="trouble">6. 충전이 안 될 때</h2>
        <ol>
          <li>커넥터가 끝까지 결합되었는지, 충전구 잠금이 풀리지 않았는지 확인합니다.</li>
          <li>운영기관 앱에서 해당 충전기의 실시간 상태(사용 중·점검)를 확인합니다.</li>
          <li>다른 커넥터나 옆 충전기로 시도합니다.</li>
          <li>충전기 옆 고객센터 번호나 앱의 고장 신고로 접수합니다. 무공해차 통합누리집에서도 신고할 수 있습니다.</li>
        </ol>
        <p>{LIVE_NOTE}</p>
      </div>

      <AdSlot slot="guide-mid" />

      <section className="mt-8">
        <Faq items={faqs} />
      </section>

      <section className="mt-8">
        <h2 className="text-[18px] font-extrabold text-deep-900">지역별로 바로 찾기</h2>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {[
            ["/theme/fast", "전국 급속 충전소"],
            ["/theme/ultra", "100kW 이상 초급속"],
            ["/theme/highway", "고속도로 휴게소"],
            ["/theme/24h", "24시간 충전소"],
            ["/region/seoul", "서울"],
            ["/region/gyeonggi", "경기"],
            ["/region/incheon", "인천"],
            ["/region/busan", "부산"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="chip border border-ink-100 bg-white px-2.5 py-1.5 text-ink-700 hover:border-ink-300">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 rounded-xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">{DATA_NOTE}</p>
    </div>
  );
}
