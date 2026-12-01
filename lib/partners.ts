// 쿠팡 파트너스 추천 상품 — 전기차찾기 「충전하러 나갈 때 차에 두면 좋은 것」
// 상품명·가격·링크는 2026-12-01 기준, 쿠팡 파트너스 Open API 검색 결과(로켓배송)를 그대로 옮겼습니다.
// 가격과 재고는 수시로 바뀌므로 화면에 기준일을 함께 표시합니다.

export type PartnerPick = {
  id: string;
  name: string;
  price: number;
  image: string;
  url: string;
  /** 이 상품을 추천하는 이유 한 줄 */
  reason: string;
};

export const PARTNER_HEADING = "충전하러 나갈 때 차에 두면 좋은 것";
export const PARTNER_INTRO = "충전 케이블을 정리해 두는 파우치와 차 안 충전기, 트렁크 정리함입니다.";
export const PARTNER_UPDATED = "2026-12-01";

/** 공정거래위원회 표시광고 심사지침에 따른 경제적 이해관계 고지 문구 */
export const PARTNER_DISCLOSURE =
  "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

export const PARTNER_PICKS: PartnerPick[] = [
  {
    id: "8916067064",
    name: "전기차 충전 케이블 수납 파우치 (코히모)",
    price: 7150,
    image:
      "/partners/8916067064.jpg",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=8916067064&itemId=26050859723&vendorItemId=93062926356&traceid=V0-153-b15b3987812eb7bf&requestid=20261201153333059106149412&token=31850C%7CGM&pt=0&slot=3",
    reason:
      "충전 케이블을 말아 넣어 두는 파우치입니다. 트렁크에서 케이블이 엉키는 걸 줄여 줍니다.",
  },
  {
    id: "2208231910",
    name: "PD 3.1 75W 3포트 시거잭 충전기 (홈플래닛)",
    price: 6890,
    image:
      "/partners/2208231910.jpg",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=2208231910&itemId=3758048658&vendorItemId=71743154491&traceid=V0-153-ea5ae47fb2a830ee&requestid=20261201153322640278517819&token=31850C%7CMIXED&pt=0&slot=10",
    reason:
      "3포트 75W 시거잭 충전기로, 충전 중에도 내비와 휴대폰을 함께 쓸 수 있습니다.",
  },
  {
    id: "9682886889",
    name: "칸막이 트렁크 정리함 (테리누아)",
    price: 13190,
    image:
      "/partners/9682886889.jpg",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=9682886889&itemId=28955309191&vendorItemId=95885763879&traceid=V0-153-10e2e7383bfc09ab&clickBeacon=175b2860-ed51-11f1-8e7e-c199f708537f%7E3&requestid=20261201153316481221670857&token=31850C%7CMIXED&pt=1&slot=2",
    reason:
      "칸막이가 있어 충전 케이블과 세차 도구를 나눠 담기 좋습니다.",
  },
];
