import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { byFastFirst, getOperator, operatorPages, regions, stations } from "@/lib/data";
import { absUrl } from "@/lib/site";
import { DATA_NOTE, LIVE_NOTE, n, percent } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import StationCard from "@/components/StationCard";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";

export const dynamicParams = false;

export function generateStaticParams() {
  return operatorPages.map((o) => ({ slug: o.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const op = getOperator(slug);
  if (!op) return {};
  const list = stations.filter((s) => s.operator === op.name);
  const fast = list.reduce((a, s) => a + s.fast, 0);
  const title = `${op.name} 전기차 충전소 ${n(op.count)}곳 — 급속 ${n(fast)}기`;
  const description = `${op.name}가 운영하는 전국 전기차 충전소 ${n(op.count)}곳, 충전기 ${n(
    op.chargers
  )}기를 시·도별로 정리했습니다. 급속 ${n(fast)}기. 충전기 출력·커넥터와 지도 링크.`;
  return {
    title,
    description,
    alternates: { canonical: `/operator/${op.slug}` },
    openGraph: { title, description, url: absUrl(`/operator/${op.slug}`), type: "article" },
  };
}

export default async function OperatorPage({ params }: Props) {
  const { slug } = await params;
  const op = getOperator(slug);
  if (!op) notFound();
  const list = stations.filter((s) => s.operator === op.name);
  const fast = list.reduce((a, s) => a + s.fast, 0);
  const slow = list.reduce((a, s) => a + s.slow, 0);
  const ultra = list.filter((s) => s.ultra > 0).length;
  const top = [...list].sort(byFastFirst).slice(0, 8);
  const byRegion = regions
    .map((r) => ({ region: r, count: list.filter((s) => s.sidoSlug === r.slug).length }))
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count);

  const faqs = [
    {
      q: `${op.name} 충전소는 전국에 몇 곳인가요?`,
      a: `공용 충전소 ${n(op.count)}곳, 충전기 ${n(op.chargers)}기를 운영하는 것으로 자료에 등록되어 있습니다. 급속 충전기 ${n(
        fast
      )}기, 완속 ${n(slow)}기입니다.`,
    },
    {
      q: "충전 요금과 회원카드는 어떻게 되나요?",
      a: `${op.name}의 요금은 회원·비회원, 충전 속도, 시간대에 따라 다릅니다. 공공데이터에는 요금 정보가 없어 이 사이트에 표시하지 않으며, 운영기관 앱이나 홈페이지에서 확인할 수 있습니다.`,
    },
    {
      q: "충전기 고장은 어디에 신고하나요?",
      a: "충전기 옆에 붙은 고객센터 번호나 운영기관 앱의 고장 신고 메뉴를 이용하세요. 무공해차 통합누리집에서도 충전기 고장을 신고할 수 있습니다.",
    },
  ];

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: "운영기관별", href: absUrl("/#themes") },
            { name: op.name, href: absUrl(`/operator/${op.slug}`) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${op.name} 전기차 충전소`,
            url: absUrl(`/operator/${op.slug}`),
            inLanguage: "ko-KR",
          },
          faqJsonLd(faqs),
        ]}
      />

      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "운영기관별", href: "/#themes" }, { name: op.name }]} />

      <header className="mt-3">
        <h1 className="text-[25px] font-extrabold leading-tight text-deep-900 sm:text-[33px]">
          {op.name} 전기차 충전소 {n(op.count)}곳
          <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
            충전기 {n(op.chargers)}기 · 급속 {n(fast)}기 · 100kW+ 충전소 {n(ultra)}곳
          </span>
        </h1>
      </header>

      <section className="mt-5 space-y-3 text-[15px] leading-[1.85] text-ink-700">
        <p>
          {op.name}가 운영하는 공용 전기차 충전소는 전국 {n(op.count)}곳입니다. 충전기는 {n(op.chargers)}기이며 이 가운데
          급속이 {n(fast)}기({percent(fast, op.chargers)}%), 완속이 {n(slow)}기입니다.
        </p>
        <p>
          지역별로는 {byRegion.slice(0, 4).map((x) => `${x.region.name} ${n(x.count)}곳`).join(", ")} 순으로 많습니다.
          운영기관이 같아도 충전 요금과 회원 혜택은 앱 기준으로 안내되므로, 자주 쓰는 충전소라면 해당 앱을 설치해 두는
          것이 편리합니다.
        </p>
      </section>

      <AdSlot slot="operator-top" />

      <section className="mt-8">
        <h2 className="text-[20px] font-extrabold text-deep-900">급속 충전기가 많은 충전소</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {top.map((s) => (
            <StationCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[20px] font-extrabold text-deep-900">시·도별 충전소 수</h2>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {byRegion.map(({ region, count }) => (
            <li key={region.slug}>
              <Link
                href={`/region/${region.slug}`}
                className="chip border border-ink-100 bg-white px-2.5 py-1.5 text-ink-700 hover:border-ink-300"
              >
                {region.name}
                <span className="text-ink-500">{n(count)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <Faq items={faqs} title={`${op.name} 충전소 자주 묻는 질문`} />
      </section>

      <section className="mt-8">
        <h2 className="text-[18px] font-extrabold text-deep-900">다른 운영기관</h2>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {operatorPages.filter((o) => o.slug !== op.slug).map((o) => (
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
      </section>

      <section className="mt-8 rounded-2xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">
        <p>{DATA_NOTE}</p>
        <p className="mt-1.5">{LIVE_NOTE}</p>
      </section>
    </div>
  );
}
