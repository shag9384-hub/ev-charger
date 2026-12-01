import Link from "next/link";
import type { Metadata } from "next";
import { byFastFirst, meta, operatorPages, regions, stations, topOperatorsIn } from "@/lib/data";
import { SITE } from "@/lib/site";
import { DATA_NOTE, LIVE_NOTE, homeFaq, n } from "@/lib/text";
import { THEMES } from "@/lib/themes";
import SearchWidget from "@/components/SearchWidget";
import StationCard from "@/components/StationCard";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import PartnerPicks from "@/components/PartnerPicks";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const faqs = homeFaq();
  const topFastStations = [...stations].sort(byFastFirst).slice(0, 6);
  const topOps = topOperatorsIn(stations, 6);
  const fastShare = Math.round((meta.fast / meta.chargers) * 100);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE.name,
            url: SITE.url,
            description: SITE.description,
            inLanguage: "ko-KR",
            publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
          },
          faqJsonLd(faqs),
        ]}
      />

      <section className="bg-deep-900 pb-8 pt-10 text-white sm:pt-14">
        <div className="wrap">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-mint-200">
            공공데이터 기반 · {meta.sourcePrimaryDate} 기준 충전소 {n(meta.stations)}곳
          </p>
          <h1 className="mt-4 text-[27px] font-extrabold leading-[1.32] tracking-tight sm:text-[40px]">
            가까운 전기차 충전소,
            <br />
            <span className="text-mint-200">급속·완속</span>을 한눈에
          </h1>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-white/75 sm:text-[16px]">
            전국 공용 충전기 {n(meta.chargers)}기를 충전소 {n(meta.stations)}곳으로 정리했습니다. 급속·완속 구분과
            충전기 출력, 커넥터 타입, 운영기관을 확인하고 네이버지도·카카오맵으로 바로 이동하세요.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/80">
            <span>
              급속 <strong className="text-[17px] text-white">{n(meta.fast)}</strong>기
            </span>
            <span>
              100kW+ <strong className="text-[17px] text-white">{n(meta.ultra)}</strong>기
            </span>
            <span>
              완속 <strong className="text-[17px] text-white">{n(meta.slow)}</strong>기
            </span>
            <span>
              <strong className="text-[17px] text-white">{meta.sidoCount}</strong>개 시·도 {meta.sigunguCount}개 시·군·구
            </span>
          </div>
        </div>
      </section>

      <div className="wrap -mt-4">
        <SearchWidget regions={regions.map((r) => ({ name: r.name, slug: r.slug, count: r.count, fast: r.fast }))} />
      </div>

      <div className="wrap mt-10 space-y-14">
        <AdSlot slot="home-top" />

        <section id="regions" aria-labelledby="regions-heading">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 id="regions-heading" className="text-[22px] font-extrabold text-deep-900">
                시·도별 전기차 충전소
              </h2>
              <p className="mt-1 text-[14px] text-ink-500">
                우리 지역을 선택하면 시·군·구별 충전소와 급속·완속 충전기 수를 볼 수 있습니다.
              </p>
            </div>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {regions.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/region/${r.slug}`}
                  className="card flex h-full flex-col justify-between p-4 transition hover:-translate-y-0.5 hover:border-mint-200 hover:shadow-sm"
                >
                  <span className="text-[16px] font-extrabold text-deep-900">{r.name}</span>
                  <span className="mt-1 text-[12.5px] text-ink-500">
                    충전소 {n(r.count)}곳 · 급속 {n(r.fast)}기
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="themes" aria-labelledby="themes-heading">
          <h2 id="themes-heading" className="text-[22px] font-extrabold text-deep-900">
            상황별로 찾기
          </h2>
          <p className="mt-1 text-[14px] text-ink-500">충전 속도와 시설 종류, 운영기관으로도 찾아볼 수 있습니다.</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {THEMES.map((t) => {
              const count = stations.filter(t.match).length;
              return (
                <li key={t.slug}>
                  <Link
                    href={`/theme/${t.slug}`}
                    className="card flex items-center justify-between gap-2 px-4 py-3.5 hover:border-mint-200"
                  >
                    <span className="text-[14.5px] font-bold text-deep-900">{t.name}</span>
                    <span className="chip bg-ink-100 text-[11.5px] text-ink-700">{n(count)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[13px] text-ink-500">
            운영기관별로는 {topOps.map((o) => `${o.name} ${n(o.count)}곳`).join(", ")} 순입니다.
          </p>
          <div className="mt-4">
            <p className="text-[13px] font-bold text-deep-900">운영기관별로 찾기</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {operatorPages.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/operator/${o.slug}`}
                    className="chip border border-ink-100 bg-white px-2.5 py-1.5 text-ink-700 hover:border-ink-300"
                  >
                    {o.name}
                    <span className="text-ink-500">{n(o.count)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="top-heading">
          <h2 id="top-heading" className="text-[22px] font-extrabold text-deep-900">
            급속 충전기가 가장 많은 충전소
          </h2>
          <p className="mt-1 text-[14px] text-ink-500">
            한 곳에서 여러 대를 동시에 충전할 수 있어 대기 가능성이 낮은 곳입니다. 시설·운영기관 사정으로 일부가
            점검 중일 수 있습니다.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {topFastStations.map((s) => (
              <StationCard key={s.slug} s={s} />
            ))}
          </div>
        </section>

        <AdSlot slot="home-mid" />

        <section aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-[22px] font-extrabold text-deep-900">
            충전소, 이렇게 고르세요
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              {
                t: "이동 중이면 급속",
                d: `급속 충전기는 전체의 ${fastShare}%입니다. 30~60분에 80%까지 충전할 수 있어 장거리 이동의 중간 보충에 적합합니다.`,
              },
              {
                t: "머무는 시간이 길면 완속",
                d: "쇼핑·업무·숙박처럼 2시간 이상 머문다면 완속 충전기가 효율적입니다. 주차와 충전을 함께 해결할 수 있습니다.",
              },
              {
                t: "커넥터를 먼저 확인",
                d: "국내 전기차는 대부분 DC콤보(CCS1)를 씁니다. 충전소 카드의 커넥터 표시를 보고 내 차와 맞는지 확인하세요.",
              },
            ].map((c) => (
              <div key={c.t} className="card p-5">
                <p className="text-[16px] font-extrabold text-deep-900">{c.t}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-700">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card overflow-hidden bg-gradient-to-br from-deep-900 to-deep-800 p-6 text-white sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[20px] font-extrabold">처음 충전하시나요?</h2>
              <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-white/75">
                급속·완속 차이, 커넥터 종류, 요금 확인 방법, 충전 예절까지 5분이면 확인할 수 있습니다.
              </p>
            </div>
            <Link href="/guide" className="btn-call shrink-0 !bg-white !text-deep-900">
              이용 가이드 보기
            </Link>
          </div>
        </section>

        <Faq items={faqs} />

        <PartnerPicks />

        <section className="rounded-2xl bg-ink-100/60 p-5 text-[13px] leading-relaxed text-ink-500">
          <h2 className="text-[15px] font-bold text-deep-900">데이터 안내</h2>
          <p className="mt-1.5">{DATA_NOTE}</p>
          <p className="mt-1.5">{LIVE_NOTE}</p>
          <p className="mt-1.5">
            출처: {meta.sourcePrimary}({meta.sourcePrimaryDate}), {meta.sourceSecondary}({meta.sourceSecondaryDate}). 본
            사이트는 공공데이터를 정리해 제공하는 정보 서비스이며 충전 사업자가 아닙니다.
          </p>
        </section>
      </div>
    </>
  );
}
