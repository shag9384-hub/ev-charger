import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { byFastFirst, regions, stations } from "@/lib/data";
import { absUrl } from "@/lib/site";
import { DATA_NOTE, LIVE_NOTE, n } from "@/lib/text";
import { THEMES, getTheme } from "@/lib/themes";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import StationCard from "@/components/StationCard";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";

export const dynamicParams = false;

export function generateStaticParams() {
  return THEMES.map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const theme = getTheme(slug);
  if (!theme) return {};
  const list = stations.filter(theme.match);
  return {
    title: `${theme.title} (${n(list.length)}곳)`,
    description: `${theme.description} 총 ${n(list.length)}곳, 급속 ${n(
      list.reduce((a, s) => a + s.fast, 0)
    )}기. 시·도별 분포와 주요 충전소를 확인하세요.`,
    alternates: { canonical: `/theme/${theme.slug}` },
    openGraph: {
      title: `${theme.title} (${n(list.length)}곳)`,
      description: theme.description,
      url: absUrl(`/theme/${theme.slug}`),
      type: "article",
    },
  };
}

export default async function ThemePage({ params }: Props) {
  const { slug } = await params;
  const theme = getTheme(slug);
  if (!theme) notFound();
  const list = stations.filter(theme.match);
  const intro = theme.intro(list);
  const faqs = theme.faq(list);
  const top = [...list].sort(byFastFirst).slice(0, 12);

  const byRegion = regions
    .map((r) => {
      const items = list.filter((s) => s.sidoSlug === r.slug);
      return { region: r, count: items.length, fast: items.reduce((a, s) => a + s.fast, 0) };
    })
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count);

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: "상황별 찾기", href: absUrl("/#themes") },
            { name: theme.name, href: absUrl(`/theme/${theme.slug}`) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: theme.title,
            url: absUrl(`/theme/${theme.slug}`),
            inLanguage: "ko-KR",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: list.length,
              itemListElement: top.map((s, i) => ({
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

      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "상황별 찾기", href: "/#themes" }, { name: theme.name }]} />

      <header className="mt-3">
        <h1 className="text-[25px] font-extrabold leading-tight text-deep-900 sm:text-[34px]">
          {theme.h1} {n(list.length)}곳
          <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
            전국 급속 {n(list.reduce((a, s) => a + s.fast, 0))}기 · 완속 {n(list.reduce((a, s) => a + s.slow, 0))}기
          </span>
        </h1>
      </header>

      <section className="mt-5 space-y-3 text-[15px] leading-[1.85] text-ink-700">
        {intro.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </section>

      <AdSlot slot="theme-top" />

      <section className="mt-8">
        <h2 className="text-[20px] font-extrabold text-deep-900">충전기가 많은 충전소</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {top.map((s) => (
            <StationCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[20px] font-extrabold text-deep-900">시·도별 분포</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr className="border-b border-ink-100 text-left text-[12.5px] text-ink-500">
                <th className="py-2 pr-3 font-semibold">시·도</th>
                <th className="py-2 pr-3 font-semibold">충전소</th>
                <th className="py-2 pr-3 font-semibold">급속 충전기</th>
                <th className="py-2 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {byRegion.map(({ region, count, fast }) => (
                <tr key={region.slug} className="border-b border-ink-100">
                  <td className="py-2 pr-3 font-semibold text-deep-900">
                    <Link href={`/region/${region.slug}`} className="hover:underline">
                      {region.name}
                    </Link>
                  </td>
                  <td className="py-2 pr-3 text-ink-700">{n(count)}곳</td>
                  <td className="py-2 pr-3 text-ink-700">{n(fast)}기</td>
                  <td className="py-2 text-right">
                    <Link href={`/region/${region.slug}`} className="text-[12.5px] font-semibold text-mint-700 hover:underline">
                      지역 보기
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AdSlot slot="theme-bottom" />

      <section className="mt-10">
        <Faq items={faqs} title={`${theme.name} 자주 묻는 질문`} />
      </section>

      <section className="mt-8">
        <h2 className="text-[18px] font-extrabold text-deep-900">다른 상황별 목록</h2>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {THEMES.filter((t) => t.slug !== theme.slug).map((t) => (
            <li key={t.slug}>
              <Link
                href={`/theme/${t.slug}`}
                className="chip border border-ink-100 bg-white px-2.5 py-1.5 text-ink-700 hover:border-ink-300"
              >
                {t.name}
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
