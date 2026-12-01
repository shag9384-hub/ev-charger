import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRegion, regions, stationsInSido, topFast } from "@/lib/data";
import { absUrl } from "@/lib/site";
import { DATA_NOTE, LIVE_NOTE, n, percent, regionFaq, regionIntro } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import StationCard from "@/components/StationCard";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import RegionNav from "@/components/RegionNav";
import { THEMES } from "@/lib/themes";

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map((r) => ({ sido: r.slug }));
}

type Props = { params: Promise<{ sido: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sido } = await params;
  const region = getRegion(sido);
  if (!region) return {};
  const title = `${region.name} 전기차 충전소 ${n(region.count)}곳 — 급속 ${n(region.fast)}기`;
  const description = `${region.name} 공용 전기차 충전소 ${n(region.count)}곳, 충전기 ${n(
    region.chargers
  )}기를 시·군·구별로 정리했습니다. 급속 ${n(region.fast)}기, 100kW 이상 ${n(region.ultra)}기, 완속 ${n(
    region.slow
  )}기. 충전기 출력·커넥터·운영기관과 지도 길찾기를 확인하세요.`;
  return {
    title,
    description,
    alternates: { canonical: `/region/${region.slug}` },
    openGraph: { title, description, url: absUrl(`/region/${region.slug}`), type: "article" },
  };
}

export default async function RegionPage({ params }: Props) {
  const { sido } = await params;
  const region = getRegion(sido);
  if (!region) notFound();
  const list = stationsInSido(sido);
  const intro = regionIntro(region, list);
  const faqs = regionFaq(region, list);
  const fastStations = topFast(list, 8);
  const ultraStations = [...list].filter((s) => s.ultra > 0).sort((a, b) => b.ultra - a.ultra).slice(0, 4);
  const themed = THEMES.map((t) => ({ t, count: list.filter(t.match).length })).filter((x) => x.count > 0);

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: region.name, href: absUrl(`/region/${region.slug}`) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${region.name} 전기차 충전소 목록`,
            url: absUrl(`/region/${region.slug}`),
            inLanguage: "ko-KR",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: region.count,
              itemListElement: fastStations.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: s.name,
                url: absUrl(`/station/${s.slug}`),
              })),
            },
          },
          faqJsonLd(faqs),
        ]}
      />

      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "지역별 찾기", href: "/#regions" }, { name: region.name }]} />

      <header className="mt-3">
        <p className="text-[13px] font-bold text-mint-600">{region.fullName}</p>
        <h1 className="mt-1 text-[25px] font-extrabold leading-tight text-deep-900 sm:text-[34px]">
          {region.name} 전기차 충전소 {n(region.count)}곳
          <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
            급속 {n(region.fast)}기 · 완속 {n(region.slow)}기 · 100kW+ {n(region.ultra)}기
          </span>
        </h1>
      </header>

      <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { k: "충전소", v: `${n(region.count)}곳` },
          { k: "급속 충전기", v: `${n(region.fast)}기` },
          { k: "100kW 이상", v: `${n(region.ultra)}기` },
          { k: "완속 충전기", v: `${n(region.slow)}기` },
        ].map((s) => (
          <div key={s.k} className="card px-3 py-3 text-center">
            <dt className="text-[12px] text-ink-500">{s.k}</dt>
            <dd className="mt-0.5 text-[19px] font-extrabold text-deep-900">{s.v}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-6 space-y-3 text-[15px] leading-[1.85] text-ink-700">
        {intro.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </section>

      <AdSlot slot="region-top" />

      <section aria-labelledby="sigungu-heading" className="mt-8">
        <h2 id="sigungu-heading" className="text-[20px] font-extrabold text-deep-900">
          {region.name} 시·군·구별 보기
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-500">
          시·군·구를 선택하면 해당 지역 충전소 전체와 급속·완속 구성, 운영기관을 볼 수 있습니다.
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {region.sigungu.map((sg) => (
            <li key={sg.slug}>
              <Link
                href={`/region/${region.slug}/${sg.slug}`}
                className="card flex items-center justify-between gap-2 px-3.5 py-3 text-[14px] font-semibold text-deep-900 hover:border-mint-200"
              >
                <span className="truncate">{sg.name}</span>
                <span className="chip bg-ink-100 text-[11.5px] text-ink-700">{n(sg.count)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[12px] text-ink-500">
          숫자는 충전소 수입니다. 급속 충전기 비율은 {percent(region.fast, region.chargers)}%입니다.
        </p>
      </section>

      <section aria-labelledby="fast-heading" className="mt-10">
        <h2 id="fast-heading" className="text-[20px] font-extrabold text-deep-900">
          {region.name} 급속 충전기가 많은 충전소
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-500">
          급속 충전기 수가 많은 순서입니다. 커넥터와 출력을 확인하고 지도로 바로 이동할 수 있습니다.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {fastStations.map((s) => (
            <StationCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      {ultraStations.length > 0 && (
        <section aria-labelledby="ultra-heading" className="mt-8">
          <h2 id="ultra-heading" className="text-[18px] font-extrabold text-deep-900">
            {region.name} 100kW 이상 초급속 충전소
          </h2>
          <ul className="mt-3 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white">
            {ultraStations.map((s) => (
              <li key={s.slug} className="flex items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <Link href={`/station/${s.slug}`} className="block truncate text-[15px] font-bold text-deep-900 hover:underline">
                    {s.name}
                  </Link>
                  <p className="truncate text-[12.5px] text-ink-500">
                    {s.sigungu} · {s.operator} · 100kW+ {s.ultra}기
                  </p>
                </div>
                <Link href={`/theme/ultra`} className="shrink-0 text-[12px] font-bold text-volt-700 hover:underline">
                  초급속 전체
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="theme-heading" className="mt-10">
        <h2 id="theme-heading" className="text-[18px] font-extrabold text-deep-900">
          {region.name}에서 상황별로 찾기
        </h2>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {themed.map(({ t, count }) => (
            <li key={t.slug}>
              <Link
                href={`/theme/${t.slug}`}
                className="chip border border-ink-100 bg-white px-2.5 py-1.5 text-ink-700 hover:border-ink-300"
              >
                {t.name}
                <span className="text-ink-500">{n(count)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[12px] text-ink-500">전국 기준 목록이며, 숫자는 해당 조건의 충전소 수입니다.</p>
      </section>

      <AdSlot slot="region-bottom" />

      <section className="mt-10">
        <Faq items={faqs} title={`${region.name} 전기차 충전소 자주 묻는 질문`} />
      </section>

      <RegionNav current={region.slug} />

      <section className="mt-8 rounded-2xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">
        <p>{DATA_NOTE}</p>
        <p className="mt-1.5">{LIVE_NOTE}</p>
      </section>
    </div>
  );
}
