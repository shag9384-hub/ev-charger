import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { byFastFirst, getSigungu, regions, stationsInSigungu } from "@/lib/data";
import type { Station } from "@/lib/types";
import { absUrl } from "@/lib/site";
import { DATA_NOTE, LIVE_NOTE, n, sigunguFaq, sigunguIntro } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import StationCard, { StationRow, type StationSlim } from "@/components/StationCard";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";

export const dynamicParams = false;

const LIST_HEAD = 60;
const LIST_MORE = 140;

const slim = (s: Station): StationSlim => ({
  slug: s.slug,
  name: s.name,
  operator: s.operator,
  kindSmall: s.kindSmall,
  fast: s.fast,
  slow: s.slow,
  address: s.address,
  detail: s.detail,
});

function Rows({ items }: { items: StationSlim[] }) {
  return (
    <>
      {items.map((s) => (
        <StationRow key={s.slug} s={s} />
      ))}
    </>
  );
}

export function generateStaticParams() {
  const limit = Number(process.env.SSG_LIMIT || 0);
  const all = regions.flatMap((r) => r.sigungu.map((sg) => ({ sido: r.slug, sigungu: sg.slug })));
  return limit > 0 ? all.slice(0, Math.max(20, Math.ceil(limit / 10))) : all;
}

type Props = { params: Promise<{ sido: string; sigungu: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sido, sigungu } = await params;
  const found = getSigungu(sido, sigungu);
  if (!found) return {};
  const list = stationsInSigungu(sido, sigungu);
  const title = `${found.sigungu.name} 전기차 충전소 ${n(found.sigungu.count)}곳 — 급속 ${n(found.sigungu.fast)}기`;
  const description = `${found.region.name} ${found.sigungu.name} 공용 전기차 충전소 ${n(found.sigungu.count)}곳. 급속 ${n(
    found.sigungu.fast
  )}기, 완속 ${n(found.sigungu.slow)}기, 100kW 이상 ${n(found.sigungu.ultra)}기. ${list
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ")}${list.length > 3 ? " 등" : ""} 충전기 출력·커넥터·운영기관과 지도 링크.`;
  return {
    title,
    description,
    alternates: { canonical: `/region/${found.region.slug}/${found.sigungu.slug}` },
    openGraph: { title, description, url: absUrl(`/region/${found.region.slug}/${found.sigungu.slug}`), type: "article" },
  };
}

export default async function SigunguPage({ params }: Props) {
  const { sido, sigungu } = await params;
  const found = getSigungu(sido, sigungu);
  if (!found) notFound();
  const { region, sigungu: sg } = found;
  const list = stationsInSigungu(sido, sigungu);
  const intro = sigunguIntro(region, sg, list);
  const faqs = sigunguFaq(region, sg, list);
  const others = region.sigungu.filter((s) => s.slug !== sg.slug);

  const sorted = [...list].sort((a, b) => a.name.localeCompare(b.name, "ko")).map(slim);
  const head = sorted.slice(0, LIST_HEAD);
  const rest = sorted.slice(LIST_HEAD, LIST_HEAD + LIST_MORE);
  const named = sorted.slice(LIST_HEAD + LIST_MORE);
  const fastStations = [...list].filter((s) => s.fast > 0).sort(byFastFirst).slice(0, 6);

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: region.name, href: absUrl(`/region/${region.slug}`) },
            { name: sg.name, href: absUrl(`/region/${region.slug}/${sg.slug}`) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${sg.name} 전기차 충전소 목록`,
            url: absUrl(`/region/${region.slug}/${sg.slug}`),
            inLanguage: "ko-KR",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: list.length,
              itemListElement: list.slice(0, 60).map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: s.name,
                url: absUrl(s.detail ? `/station/${s.slug}` : `/region/${region.slug}/${sg.slug}`),
              })),
            },
          },
          faqJsonLd(faqs),
        ]}
      />

      <Breadcrumb
        items={[{ name: "홈", href: "/" }, { name: region.name, href: `/region/${region.slug}` }, { name: sg.name }]}
      />

      <header className="mt-3">
        <p className="text-[13px] font-bold text-mint-600">
          <Link href={`/region/${region.slug}`} className="hover:underline">
            {region.name}
          </Link>
        </p>
        <h1 className="mt-1 text-[25px] font-extrabold leading-tight text-deep-900 sm:text-[32px]">
          {sg.name} 전기차 충전소 {n(sg.count)}곳
          <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
            급속 {n(sg.fast)}기 · 완속 {n(sg.slow)}기 · 100kW+ {n(sg.ultra)}기
          </span>
        </h1>
      </header>

      <section className="mt-5 space-y-3 text-[15px] leading-[1.85] text-ink-700">
        {intro.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </section>

      <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { k: "충전소", v: `${n(sg.count)}곳` },
          { k: "급속 충전기", v: `${n(sg.fast)}기` },
          { k: "완속 충전기", v: `${n(sg.slow)}기` },
          { k: "100kW 이상", v: `${n(sg.ultra)}기` },
        ].map((s) => (
          <div key={s.k} className="card px-3 py-3 text-center">
            <dt className="text-[12px] text-ink-500">{s.k}</dt>
            <dd className="mt-0.5 text-[19px] font-extrabold text-deep-900">{s.v}</dd>
          </div>
        ))}
      </dl>

      <AdSlot slot="sigungu-top" />

      {fastStations.length > 0 && (
        <section className="mt-6">
          <h2 className="text-[19px] font-extrabold text-deep-900">급속 충전기가 많은 충전소</h2>
          <p className="mt-1 text-[13.5px] text-ink-500">충전기 수가 많은 순서입니다. 커넥터와 출력을 함께 확인하세요.</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {fastStations.map((s) => (
              <StationCard key={s.slug} s={s} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-[19px] font-extrabold text-deep-900">{sg.name} 충전소 전체 목록</h2>
        <p className="mt-1 text-[13.5px] text-ink-500">
          가나다순입니다. ‘지도’를 누르면 카카오맵에서 위치를 확인할 수 있습니다. 상세 페이지가 있는 충전소는 이름을 눌러
          충전기 구성과 이용 팁을 볼 수 있습니다.
        </p>
        <ul className="mt-3 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white">
          <Rows items={head} />
        </ul>
        {rest.length > 0 && (
          <details className="mt-3 overflow-hidden rounded-2xl border border-ink-100 bg-white">
            <summary className="cursor-pointer list-none px-4 py-3 text-[14px] font-semibold text-deep-900 marker:hidden">
              나머지 {n(rest.length + named.length)}곳 더 보기 <span className="text-ink-500">▾</span>
            </summary>
            <ul className="divide-y divide-ink-100 border-t border-ink-100">
              <Rows items={rest} />
            </ul>
            {named.length > 0 && (
              <div className="border-t border-ink-100 px-4 py-3">
                <p className="text-[12.5px] text-ink-500">이름순 나머지 {n(named.length)}곳</p>
                <ul className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-3">
                  {named.map((s) => (
                    <li key={s.slug} className="truncate text-[12.5px]">
                      {s.detail ? (
                        <Link href={`/station/${s.slug}`} className="text-ink-700 hover:text-deep-900 hover:underline">
                          {s.name}
                        </Link>
                      ) : (
                        <span className="text-ink-700">{s.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </details>
        )}
      </section>

      <section className="mt-8">
        <Faq items={faqs} title={`${sg.name} 전기차 충전소 자주 묻는 질문`} />
      </section>

      <section className="mt-8">
        <h2 className="text-[18px] font-extrabold text-deep-900">{region.name}의 다른 시·군·구</h2>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/region/${region.slug}/${s.slug}`}
                className="chip border border-ink-100 bg-white px-2.5 py-1.5 text-ink-700 hover:border-ink-300"
              >
                {s.name}
                <span className="text-ink-500">{n(s.count)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13.5px] leading-relaxed text-ink-500">
          처음 충전하신다면 <Link href="/guide" className="font-semibold text-deep-900 underline">이용 가이드</Link>에서
          급속·완속 차이와 커넥터, 요금 확인 방법을 확인하세요.
        </p>
      </section>

      <section className="mt-8 rounded-2xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">
        <p>{DATA_NOTE}</p>
        <p className="mt-1.5">{LIVE_NOTE}</p>
      </section>
    </div>
  );
}
