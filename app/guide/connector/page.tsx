import type { Metadata } from "next";
import Link from "next/link";
import { absUrl } from "@/lib/site";
import { DATA_NOTE, connectorLabel } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "전기차 충전 커넥터 종류 — DC콤보·차데모·AC3상 차이",
  description:
    "DC콤보(CCS1), 차데모(CHAdeMO), AC3상, AC완속 커넥터의 차이와 내 차량에 맞는 커넥터를 확인하는 방법, 충전소에서 커넥터 표시를 읽는 법을 정리했습니다.",
  alternates: { canonical: "/guide/connector" },
};

export default function ConnectorGuidePage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", href: absUrl("/") },
          { name: "이용 가이드", href: absUrl("/guide") },
          { name: "커넥터 종류", href: absUrl("/guide/connector") },
        ])}
      />
      <Breadcrumb
        items={[
          { name: "홈", href: "/" },
          { name: "이용 가이드", href: "/guide" },
          { name: "커넥터 종류" },
        ]}
      />

      <h1 className="mt-3 text-[25px] font-extrabold leading-tight text-deep-900 sm:text-[33px]">
        전기차 충전 커넥터 종류
        <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
          내 차에 맞는 커넥터를 먼저 확인하세요
        </span>
      </h1>

      <div className="prose-ko mt-6 space-y-3 text-[15px]">
        <p>
          충전소에 도착했는데 커넥터가 맞지 않으면 충전할 수 없습니다. 충전소 카드에 표시되는 커넥터 표기는{" "}
          {connectorLabel(["DC차데모+AC3상+DC콤보"])}처럼 여러 종류가 함께 적히는 경우가 많습니다. 표기별 의미는 다음과
          같습니다.
        </p>

        <h2>DC콤보(CCS1)</h2>
        <p>
          국내 전기차의 사실상 표준입니다. 현대·기아의 대부분 차량, 국산 전기차, 국내 판매 수입 전기차가 DC콤보를
          사용합니다. 급속과 완속을 모두 지원하는 차량이 많아 DC콤보가 있는 충전소를 고르면 대부분 충전할 수 있습니다.
        </p>

        <h2>차데모(CHAdeMO)</h2>
        <p>
          일본에서 시작된 급속 충전 규격으로, 초기 보급된 전기차(예: 일부 1세대 차량)와 일본계 수입 차량이 사용합니다.
          최근 국내 신차는 거의 쓰지 않지만, 오래된 충전소에는 차데모만 있는 곳이 남아 있습니다.
        </p>

        <h2>AC3상과 AC완속(5핀)</h2>
        <p>
          완속 충전 전용 커넥터입니다. AC3상은 3상 교류를 쓰는 완속 규격이고, AC완속(5핀)은 가정용·공용 완속 충전기에
          쓰입니다. 완속은 충전 시간이 길지만 비용이 낮고 배터리 부담이 적습니다.
        </p>

        <h2>내 차 커넥터 확인법</h2>
        <ul>
          <li>차량 충전구 뚜껑 안쪽에 규격이 표기되어 있는 경우가 많습니다.</li>
          <li>차량 매뉴얼의 ‘충전’ 항목에서 지원 규격과 최대 충전 출력을 확인합니다.</li>
          <li>제조사 앱이나 커뮤니티에서 같은 차종의 충전 후기를 참고합니다.</li>
          <li>충전기 출력이 높아도 차량이 받을 수 있는 최대 출력까지만 충전됩니다.</li>
        </ul>

        <h2>충전소 표기 읽는 법</h2>
        <table>
          <thead>
            <tr>
              <th>표기</th>
              <th>의미</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>DC콤보</td>
              <td>CCS1 급속 커넥터</td>
            </tr>
            <tr>
              <td>차데모</td>
              <td>CHAdeMO 급속 커넥터</td>
            </tr>
            <tr>
              <td>AC3상</td>
              <td>3상 완속 커넥터</td>
            </tr>
            <tr>
              <td>AC완속</td>
              <td>5핀 완속 커넥터</td>
            </tr>
            <tr>
              <td>DC차데모+AC3상+DC콤보</td>
              <td>한 충전기에 세 가지 커넥터가 달린 복합형</td>
            </tr>
          </tbody>
        </table>
        <p>
          복합형 충전기는 커넥터가 여러 개여도 한 번에 한 대만 충전할 수 있는 경우가 많습니다. 대기 차량이 있다면 다른
          충전소도 함께 살펴보세요.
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
