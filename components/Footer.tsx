import Link from "next/link";
import { SITE } from "@/lib/site";
import { meta } from "@/lib/data";
import { n } from "@/lib/text";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-100 bg-white">
      <div className="wrap py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[16px] font-extrabold text-deep-900">{SITE.name}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-500">
              전국 공용 전기차 충전소 {n(meta.stations)}곳, 충전기 {n(meta.chargers)}기를 정리했습니다. 급속·완속
              구분과 충전기 출력, 커넥터, 운영기관을 한눈에 확인하고 지도로 바로 이동하세요.
            </p>
          </div>
          <div>
            <p className="text-[13px] font-bold text-deep-900">바로가기</p>
            <ul className="mt-2 space-y-1.5 text-[13px] text-ink-500">
              <li>
                <Link href="/guide" className="hover:text-deep-900">
                  충전 이용 가이드
                </Link>
              </li>
              <li>
                <Link href="/theme/fast" className="hover:text-deep-900">
                  전국 급속 충전소
                </Link>
              </li>
              <li>
                <Link href="/theme/ultra" className="hover:text-deep-900">
                  100kW 이상 초급속
                </Link>
              </li>
              <li>
                <Link href="/theme/highway" className="hover:text-deep-900">
                  고속도로 휴게소 충전소
                </Link>
              </li>
              <li>
                <Link href="/region/seoul" className="hover:text-deep-900">
                  서울 충전소
                </Link>
              </li>
              <li>
                <Link href="/region/gyeonggi" className="hover:text-deep-900">
                  경기 충전소
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-bold text-deep-900">같이 쓰는 공공데이터 지도</p>
            <ul className="mt-2 space-y-1.5 text-[13px] text-ink-500">
              <li>
                <a href={SITE.hub.url} className="font-semibold text-deep-900 hover:underline">
                  {SITE.hub.name}
                </a>
                <span className="ml-1 text-[12px] text-ink-500">— {SITE.hub.note}</span>
              </li>
              {SITE.siblings.map((s) => (
                <li key={s.url}>
                  <a href={s.url} className="font-semibold text-deep-900 hover:underline">
                    {s.name}
                  </a>
                  <span className="ml-1 text-[12px] text-ink-500">— {s.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-bold text-deep-900">안내</p>
            <ul className="mt-2 space-y-1.5 text-[13px] text-ink-500">
              <li>
                <Link href="/about" className="hover:text-deep-900">
                  서비스 소개 · 데이터 출처
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-deep-900">
                  개인정보처리방침
                </Link>
              </li>
              <li>
                <a href="https://www.ev.or.kr/nportal/main.do" rel="nofollow noopener" target="_blank" className="hover:text-deep-900">
                  무공해차 통합누리집(실시간 상태)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-ink-100 pt-6 text-[12px] leading-relaxed text-ink-500">
          {SITE.name}는 공공데이터를 정리해 제공하는 정보 서비스이며 충전 사업자가 아닙니다. 충전소 정보 기준일{" "}
          {meta.sourcePrimaryDate}, 일부 위치·이용시간 {meta.sourceSecondaryDate}. 실제 운영 여부와 요금은 운영기관
          안내를 따릅니다.
        </p>
      </div>
    </footer>
  );
}
