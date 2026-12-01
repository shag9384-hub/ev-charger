import type { Region, Sigungu, Station } from "./types";
import { meta } from "./data";
import { SITE } from "./site";
import { percent } from "./data";

export { percent };

export type Faq = { q: string; a: string };

export const n = (v: number) => v.toLocaleString("ko-KR");

export const DATA_NOTE = `이 사이트의 충전소·충전기 정보는 ${SITE.sourceName}(기준일 ${meta.sourcePrimaryDate})를 바탕으로 정리했습니다. 원본은 전국 전기차 충전기 ${n(
  meta.rawChargers
)}기 가운데 입주민 전용 등 이용이 제한된 ${n(meta.restrictedChargers)}기를 제외한 공용 충전기 ${n(
  meta.chargers
)}기이며, 충전소 ${n(meta.stations)}곳으로 묶어 보여 줍니다. 일부 충전소의 위치 좌표와 이용 가능 시간은 한국전력공사 충전소 현황(기준일 ${
  meta.sourceSecondaryDate
})과 이름이 일치하는 ${n(meta.enrichedKepco)}곳에만 덧붙였습니다.`;

export const LIVE_NOTE =
  "충전기 고장·점검 여부처럼 지금의 상태는 자료에 담겨 있지 않습니다. 출발 전 무공해차 통합누리집(ev.or.kr) 통합 지도나 운영기관 앱에서 실시간 상태를 확인하는 것이 가장 정확합니다.";

export function connectorLabel(list: string[]): string {
  if (!list.length) return "정보 없음";
  const tokenMap: Record<string, string> = {
    DC콤보: "DC콤보(CCS1)",
    차데모: "차데모(CHAdeMO)",
    AC3상: "AC3상",
    AC완속: "AC완속(5핀)",
  };
  const order = ["DC콤보", "차데모", "AC3상", "AC완속"];
  const found = new Set<string>();
  for (const raw of list) {
    for (const token of raw.split("+")) {
      const key = token.trim();
      if (key === "DC차데모") found.add("차데모");
      else if (tokenMap[key]) found.add(key);
    }
  }
  if (!found.size) return list.join(" · ");
  return order.filter((k) => found.has(k)).map((k) => tokenMap[k]).join(" · ");
}

export function powerLabel(s: Station): string {
  if (s.powerMax) return `${s.powerMax}kW`;
  if (s.fast > 0) return "출력 미표기";
  if (s.slow > 0) return "완속(AC)";
  return "정보 없음";
}

export function speedLabel(s: Station): string {
  if (s.fast > 0 && s.slow > 0) return `급속 ${s.fast}기 · 완속 ${s.slow}기`;
  if (s.fast > 0) return `급속 ${s.fast}기`;
  return `완속 ${s.slow}기`;
}

export function is24h(s: Station): boolean {
  return Boolean(s.hours && s.hours.includes("24시간"));
}

function opPhrase(list: Station[], take = 3): string {
  const map = new Map<string, number>();
  for (const s of list) map.set(s.operator, (map.get(s.operator) ?? 0) + 1);
  const top = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, take);
  return top.map(([name, count]) => `${name} ${n(count)}곳`).join(", ");
}

function kindPhrase(list: Station[], take = 3): string {
  const map = new Map<string, number>();
  for (const s of list) map.set(s.kind, (map.get(s.kind) ?? 0) + 1);
  const top = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, take);
  return top.map(([name, count]) => `${name} ${n(count)}곳`).join(", ");
}

export function regionIntro(region: Region, list: Station[]): string[] {
  const fastShare = percent(region.fast, region.chargers);
  const sgFast = [...region.sigungu].sort((a, b) => b.fast - a.fast).slice(0, 3);
  const aptShare = percent(
    list.filter((s) => s.kind === "공동주택시설").length,
    list.length
  );
  const P1 = `${region.name}에서 누구나 이용할 수 있는 전기차 충전소는 ${n(region.count)}곳, 충전기는 ${n(
    region.chargers
  )}기입니다. 이 가운데 급속 충전기가 ${n(region.fast)}기로 전체의 ${fastShare}%를 차지하고, 100kW 이상 고출력 급속은 ${n(
    region.ultra
  )}기입니다. 나머지 ${n(region.slow)}기는 완속 충전기로, 주차 시간이 긴 ${kindPhrase(list, 2)} 등에 주로 설치되어 있습니다.`;
  const P2 = `시·군·구별 급속 충전기는 ${sgFast
    .map((s) => `${s.name} ${n(s.fast)}기`)
    .join(", ")} 순으로 많습니다. 운영기관은 ${opPhrase(list, 3)} 순이며, 충전소의 ${
    aptShare >= 40 ? "절반 가까이가 공동주택 단지 안에 있습니다. 단지 내 충전기는 외부 차량 이용이 제한될 수 있으니 방문 전 확인하세요." : "상당수가 공공시설·주차장·상업시설에 있어 이동 중 이용하기 좋습니다."
  }`;
  const P3 = `장거리 이동이라면 급속 충전소를, 쇼핑이나 업무로 1~2시간 머무는 일정이라면 완속 충전소를 함께 보는 것이 좋습니다. 아래 목록에서 급속 충전기가 많은 곳부터 확인해 보세요.`;
  return [P1, P2, P3];
}

export function sigunguIntro(region: Region, sg: Sigungu, list: Station[]): string[] {
  const fastShare = percent(sg.fast, sg.chargers);
  const onlySlow = list.filter((s) => s.fast === 0).length;
  const P1 = `${region.name} ${sg.name}의 공용 전기차 충전소는 ${n(sg.count)}곳, 충전기는 ${n(sg.chargers)}기입니다. 급속 충전기 ${n(
    sg.fast
  )}기(${fastShare}%), 완속 충전기 ${n(sg.slow)}기이며 100kW 이상 고출력 급속은 ${n(sg.ultra)}기입니다.`;
  const P2 = `충전소는 ${kindPhrase(list, 3)} 등에 분포하고, 운영기관은 ${opPhrase(
    list,
    3
  )} 순입니다. 완속 충전기만 있는 충전소가 ${n(onlySlow)}곳이므로, 짧은 시간 안에 충전해야 한다면 급속 충전소를 먼저 확인하세요.`;
  const P3 =
    sg.fast >= 30
      ? `${sg.name}는 급속 충전소가 ${n(sg.fast)}기로 비교적 넉넉한 편입니다. 그래도 출퇴근 시간대에는 대기할 수 있으니 실시간 상태를 함께 확인하는 것을 권합니다.`
      : `${sg.name}는 급속 충전기가 ${n(sg.fast)}기로 많지 않은 편입니다. 장거리 이동 전에는 인접 시·군·구의 급속 충전소까지 함께 살펴보세요.`;
  return [P1, P2, P3];
}

export function regionFaq(region: Region, list: Station[]): Faq[] {
  const sgFast = [...region.sigungu].sort((a, b) => b.fast - a.fast)[0];
  const op = [...list.reduce((m, s) => m.set(s.operator, (m.get(s.operator) ?? 0) + 1), new Map<string, number>()).entries()].sort(
    (a, b) => b[1] - a[1]
  )[0];
  return [
    {
      q: `${region.name}에 전기차 충전소가 몇 곳인가요?`,
      a: `${region.name}에서 이용 가능한 공용 충전소는 ${n(region.count)}곳, 충전기는 ${n(
        region.chargers
      )}기입니다. 이 가운데 급속 ${n(region.fast)}기, 완속 ${n(region.slow)}기, 100kW 이상 고출력 급속 ${n(
        region.ultra
      )}기입니다. 입주민 전용 등 이용이 제한된 충전기는 제외한 숫자입니다.`,
    },
    {
      q: `급속 충전소가 가장 많은 지역은 어디인가요?`,
      a: `${region.name}에서는 ${sgFast.name}에 급속 충전기가 ${n(
        sgFast.fast
      )}기로 가장 많습니다. 다음으로는 ${region.sigungu
        .slice(1, 4)
        .map((s) => `${s.name} ${n(s.fast)}기`)
        .join(", ")} 순입니다.`,
    },
    {
      q: "충전 요금은 얼마인가요?",
      a: "충전 요금은 운영기관과 회원 구분에 따라 다르고, 공공데이터에 요금 항목이 없어 이 사이트에는 표시하지 않습니다. 무공해차 통합누리집의 충전요금 비교나 각 운영기관 앱에서 확인할 수 있습니다.",
    },
    {
      q: `운영기관은 어디가 많나요?`,
      a: `${region.name}에서는 ${op ? `${op[0]}가 ${n(op[1])}곳으로 가장 많고, ${opPhrase(list, 3)} 순입니다.` : "여러 운영기관이 함께 운영합니다."} 운영기관마다 요금과 회원카드가 다르니 자주 쓰는 곳의 앱을 설치해 두면 편리합니다.`,
    },
    {
      q: "데이터는 언제 기준인가요?",
      a: `${meta.sourcePrimaryDate} 기준 전국전기차충전소표준데이터입니다. 이후 새로 설치되거나 철거된 충전소는 반영되지 않았을 수 있고, 실시간 고장·점검 상태는 담겨 있지 않습니다. ${LIVE_NOTE}`,
    },
  ];
}

export function sigunguFaq(region: Region, sg: Sigungu, list: Station[]): Faq[] {
  const fastStation = [...list].filter((s) => s.fast > 0).sort((a, b) => b.fast - a.fast)[0];
  return [
    {
      q: `${sg.name}에 급속 충전소는 몇 곳인가요?`,
      a: `${sg.name}의 급속 충전기는 ${n(sg.fast)}기이며, 급속 충전기가 있는 충전소는 ${n(
        list.filter((s) => s.fast > 0).length
      )}곳입니다.${fastStation ? ` 그중 ${fastStation.name}에 급속 ${fastStation.fast}기가 있어 가장 많습니다.` : ""}`,
    },
    {
      q: "완속 충전기만 있는 곳은 어떻게 다른가요?",
      a: `완속 충전기는 충전 시간이 길어 주차와 함께 이용할 때 적합합니다. ${sg.name}에는 완속만 있는 충전소가 ${n(
        list.filter((s) => s.fast === 0).length
      )}곳 있습니다. 급하게 충전해야 한다면 급속 충전소를 고르세요.`,
    },
    {
      q: "주차료는 무료인가요?",
      a: "주차료는 충전소가 있는 시설의 정책을 따르며 공공데이터에 포함되어 있지 않습니다. 공영주차장은 유료인 경우가 많고, 마트·호텔·아파트 단지는 구매·투숙·입주 조건에 따라 다르므로 현장 안내를 확인하세요.",
    },
    {
      q: "밤이나 주말에도 이용할 수 있나요?",
      a: "시설 운영시간에 따라 다릅니다. 공공데이터에는 이용 가능 시간이 일부 충전소에만 담겨 있어, 24시간 운영 여부는 운영기관 앱이나 시설 안내로 확인하는 것이 안전합니다. 한국전력 충전소는 대부분 24시간 이용할 수 있습니다.",
    },
  ];
}

export function stationFaq(s: Station): Faq[] {
  const faqs: Faq[] = [
    {
      q: `${s.name}에는 충전기가 몇 기 있나요?`,
      a: `${speedLabel(s)}가 설치되어 있습니다. 커넥터는 ${connectorLabel(s.connectors)}, 출력은 ${powerLabel(
        s
      )}입니다. 충전기 구성은 운영기관이 증설·교체하면 달라질 수 있습니다.`,
    },
    {
      q: "이 충전소는 급속인가요, 완속인가요?",
      a:
        s.fast > 0
          ? `급속 충전기가 ${s.fast}기 있습니다.${s.ultra > 0 ? ` 이 가운데 100kW 이상 고출력 급속이 ${s.ultra}기 포함됩니다.` : ""} 급속은 30~60분 안에 80%까지 충전할 수 있어 이동 중 보충에 적합합니다.`
          : "완속 충전기만 있는 충전소입니다. 완속은 4~10시간이 걸리는 대신 주차 중 충전에 적합합니다.",
    },
    {
      q: "이용 가능 시간은 어떻게 되나요?",
      a: s.hours
        ? `한국전력공사 자료 기준 이용 가능 시간은 '${s.hours}'입니다. 시설 사정으로 바뀔 수 있으니 방문 전 운영기관에 확인하세요.`
        : "공공데이터에 이 충전소의 이용 가능 시간이 등록되어 있지 않습니다. 시설 운영시간(주차장·마트·아파트 등)에 따라 이용 가능 여부가 달라질 수 있으니 방문 전 확인하는 것이 좋습니다.",
    },
    {
      q: "충전 요금과 회원카드는 어떻게 확인하나요?",
      a: `운영기관은 ${s.operator}입니다. 요금과 결제 방식은 운영기관 앱·홈페이지에서 확인할 수 있으며, 공공데이터에는 요금 정보가 없어 이 사이트에는 표시하지 않습니다.`,
    },
    {
      q: "위치와 길찾기는 어떻게 확인하나요?",
      a: `주소는 ${s.address}입니다. ${s.lat && s.lng ? "좌표가 등록되어 있어 카카오맵 길찾기로 바로 안내받을 수 있습니다." : "정확한 입구는 시설 안내를 확인하시고, 지도에서 주소로 검색하세요."}`,
    },
  ];
  return faqs;
}

export function homeFaq(): Faq[] {
  return [
    {
      q: "급속 충전기와 완속 충전기는 어떻게 다른가요?",
      a: "급속 충전기는 50kW 이상으로 30~60분에 배터리의 80%까지 충전할 수 있어 이동 중 보충에 적합합니다. 완속 충전기는 7~11kW 수준으로 4~10시간이 걸리지만 주차 중 충전하기 좋고 비용이 저렴한 경우가 많습니다. 전국 공용 충전기 가운데 급속은 1만 7,503기, 나머지는 완속입니다.",
    },
    {
      q: "어떤 커넥터를 쓰는 충전소인지 미리 알 수 있나요?",
      a: "네. 충전소마다 DC콤보, 차데모, AC3상 등 커넥터 구성을 표시합니다. 국내 전기차는 대부분 DC콤보(CCS1)를 지원하므로 DC콤보가 있는 충전소를 고르면 대부분 충전할 수 있습니다. 차데모만 지원하는 구형 차량은 커넥터 구성을 꼭 확인하세요.",
    },
    {
      q: "충전 요금은 어디서 확인하나요?",
      a: "충전 요금은 운영기관과 회원·비회원 구분, 충전 속도에 따라 다릅니다. 공공데이터에 요금 항목이 없어 이 사이트에는 표시하지 않으며, 무공해차 통합누리집의 충전요금 비교 페이지나 운영기관 앱에서 확인할 수 있습니다.",
    },
    {
      q: "지금 충전기가 비어 있는지 알 수 있나요?",
      a: "이 사이트는 충전소의 위치·충전기 구성 정보를 정리한 곳으로, 실시간 사용 여부는 제공하지 않습니다. 무공해차 통합누리집 통합 지도나 운영기관 앱에서 실시간 상태를 확인하세요.",
    },
    {
      q: "입주민 전용 충전소도 나오나요?",
      a: "아닙니다. 아파트 단지 안이라도 외부 차량 이용이 가능한 충전기(이용가능)만 수록하고, 입주민·직원 전용으로 제한된 충전기는 제외했습니다. 단지 내 충전기는 관리사무소 정책에 따라 외부 차량 이용이 제한될 수 있습니다.",
    },
    {
      q: "데이터는 언제 기준이며 얼마나 자주 갱신되나요?",
      a: `충전소·충전기 정보는 ${meta.sourcePrimaryDate} 기준 전국전기차충전소표준데이터이고, 일부 충전소의 위치·이용시간은 ${meta.sourceSecondaryDate} 기준 한국전력공사 자료로 보강했습니다. 전기차 충전 인프라가 빠르게 늘고 있어 신설 충전소는 반영되지 않았을 수 있습니다.`,
    },
  ];
}
