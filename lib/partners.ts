// 쿠팡 파트너스 추천 상품 — 전기차찾기 「충전하러 나갈 때 차에 두면 좋은 것」
// 상품명·가격·이미지·링크는 2026-12-01 기준, 쿠팡 파트너스 Open API 검색 결과(로켓배송)를 그대로 옮겼습니다.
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
      "https://ads-partners.coupang.com/image1/xFVkni5HXjQbV1E9xEjjCxt_SxB2_N_80L-t1wLhZH3rdhxPpGRwr1UqxKLEgnSRSITGidZuV8r1B1GBSXqP6qZf7T4obkvKXeeaAXI79hvlBizRtrfpaU8TWuV1_phs6ECb2Jrj8IOOSdqDcLDQ6sRXY-2nmX7kxdUvYV44NTDyWP2zYM_gJsJsNEUwOW_KoUOfgJESLQBQGuzcanSjM5Snz2n70q47XUA2qVdgJaDCgC5S0aHH2W6ZqBYHSHCyLY5MEqj_wVioacQZLwnyBCIljTtUDjUT-D4d_pNDQ-JmPNj41s0IxIfoBaoMhrU7IX8cSb3KDIHY4icbwbWyGOVAr2kx74I6f9iWBfF_9X12TMD7UA_OMVDxq6J8iCH5zjf4Z5DrW20JeifvDXhaVQKFKP5qQQgDI8ddLpwKTSce5ptc2ns7piGlt-sqUCdRtm-IXnFpPqNQ5nKL_1BY6Wg-5m8RtsFO5LeMEyfhyyhM8hK1nhymgMgqkLLIYRvEgEG3ADkMcHnhNwfqzO-tSu4=",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=8916067064&itemId=26050859723&vendorItemId=93062926356&traceid=V0-153-b15b3987812eb7bf&requestid=20261201153333059106149412&token=31850C%7CGM&pt=0&slot=3",
    reason:
      "충전 케이블을 말아 넣어 두는 파우치입니다. 트렁크에서 케이블이 엉키는 걸 줄여 줍니다.",
  },
  {
    id: "2208231910",
    name: "PD 3.1 75W 3포트 시거잭 충전기 (홈플래닛)",
    price: 6890,
    image:
      "https://ads-partners.coupang.com/image1/bLYSBlYZtL1lx7vebOOvOLuTJORN7A3pBUG0ZsGVvJTAhhwox7SRQ7gE0e4v5lN0fbzVp390OCbcn48jJk_UlJ16SzmSUEedH5KPb6KQproyp4_6zRFOCM54h1r8Wcb1H58j7Q5iIGNg5U6eb9UMpjli2RdWsEYmnqKBujqZe5oh1fUYsAF2bBLLeMW-9VqEbZYQA7Fy5HTekk1rpC_naAUESG0DlIxqayCrngbsUNOvlSegP2-JvmNsEeoNiJYcz98pu8z7kRmI74goWOtOIjyneA_TesSAR5kTep8f88um5MQFbnRPDDf3uw0Js6qn4TC2-jaW790kddRj5rNEVgG6lOl6bZDIVD_vFMo_b_bZ7gSbvmGdCTZfaFmYBnt1PecS0RvK80ajfyGqVPTjpBolXosPOlrIajk-BDGJ8e5PxnZUexVeMolToiNrdg7VRy8aN6pn-B2EQ2WmJQ-hS-jxSRKrG8sz8-_qsga3d_6-LRJqB1mGCFhCl374Kqgc_cdZ6g1DtC-SyEpZ6x448Tn8",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=2208231910&itemId=3758048658&vendorItemId=71743154491&traceid=V0-153-ea5ae47fb2a830ee&requestid=20261201153322640278517819&token=31850C%7CMIXED&pt=0&slot=10",
    reason:
      "3포트 75W 시거잭 충전기로, 충전 중에도 내비와 휴대폰을 함께 쓸 수 있습니다.",
  },
  {
    id: "9682886889",
    name: "칸막이 트렁크 정리함 (테리누아)",
    price: 13190,
    image:
      "https://ads-partners.coupang.com/image1/brMD24u7T4LuZ7-IbncF7NRaSoEEg1wGrPAvtyQGOOCExp940EvWxciBP-LBtHc0N83gyzviGD5Kb9JpIHIlZdtkUtJlOYhCD1JtyzeqEYnvzhmm8B3DHznsASHN5kWTMnLhPw-1QvEcflx6C0aR1mvvJuxNUl1d0lKVFi4EaLL6HcdZWqkulzzTGQOe9YK7BZuPSdGzE--vPlD9sefKWvgb7qGKT2Uah18x5bPtj8bjchntmWF3mz5gczo_zetCDWTJTg_xLkgEDsYG-4MtcdAmJc5dv1R4fWx5R0DL6-7Ig86HNgRS3EqimZQcpGyVzS7IyfTltq7nSR_iuZT2ukvPD7A8n-034LWtyK2XHoaGbstAUK0jGqLJTUP-8IDjnO19eyv2i6cF1-LdWzmAKdXHgyzSs5WKzBqV9EPCoArZlsyWOtbkPslZ_3yS1Ao0hsCreGQEvg-uLTYIhaCyUT7Rn279uW0-QPcP32x_UPhn3BVTNis1JH0ULQJ8toAig0Coddi-_-FlnsfbQE0xgAqoEa39rISc",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=9682886889&itemId=28955309191&vendorItemId=95885763879&traceid=V0-153-10e2e7383bfc09ab&clickBeacon=175b2860-ed51-11f1-8e7e-c199f708537f%7E3&requestid=20261201153316481221670857&token=31850C%7CMIXED&pt=1&slot=2",
    reason:
      "칸막이가 있어 충전 케이블과 세차 도구를 나눠 담기 좋습니다.",
  },
];
