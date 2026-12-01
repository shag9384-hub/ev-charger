import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { detailStations, getStation, nearbyStations, stationsInSigungu } from "@/lib/data";
import { absUrl, directionsUrl, kakaoMapUrl, naverMapUrl } from "@/lib/site";
import { DATA_NOTE, LIVE_NOTE, connectorLabel, is24h, n, powerLabel, speedLabel, stationFaq } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import StationCard from "@/components/StationCard";

export const dynamicParams = false;

export function generateStaticParams() {
  // 로컬 검수에서 페이지 수를 줄여 빌드할 때 SSG_LIMIT 을 쓴다. 배포 빌드에서는 설정하지 않는다.
  const limit = Number(process.env.SSG_LIMIT || 0);
  const list = limit > 0 ? detailStations.slice(0, limit) : detailStations;
  return list.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getStation(slug);
  if (!s) return {};
  const title = `${s.name} 전기차 충전소 — ${s.sido} ${s.sigungu} ${speedLabel(s)}`;
  const powerPart = s.powerMax ? `최대 ${s.powerMax}kW, ` : "";
  const description = `${s.address}에 있는 ${s.operator} 전기차 충전소. ${speedLabel(s)}, ${powerPart}커넥터 ${connectorLabel(
    s.connectors
  )}.${s.hours ? ` 이용 가능 시간 ${s.hours}.` : ""} 네이버지도·카카오맵 길찾기와 주변 충전소 안내.`;
  return {
    title,
    description,
    alternates: { canonical: `/station/${s.slug}` },
    openGraph: { title, description, url: absUrl(`/station/${s.slug}`), type: "article" },
  };
}

export default async function StationPage({ params }: Props) {
  const { slug } = await params;
  const s = getStation(slug);
  if (!s) notFound();
  const faqs = stationFaq(s);
  const nearby = nearbyStations(s, 4);
  const sameArea = stationsInSigungu(s.sidoSlug, s.sigunguSlug).length;

  const rows: { k: string; v: React.ReactNode }[] = [
    { k: "주소", v: s.address },
    { k: "운영기관", v: `${s.operator}${s.operatorBig && s.operatorBig !== s.operator ? ` (${s.operatorBig})` : ""}` },
    { k: "시설 구분", v: `${s.kind} · ${s.kindSmall}` },
    { k: "충전기 구성", v: speedLabel(s) },
    { k: "충전기 출력", v: powerLabel(s) },
    { k: "커넥터", v: connectorLabel(s.connectors) },
    {
      k: "이용 가능 시간",
      v: s.hours ? (
        <span>
          {s.hours}
          {is24h(s) && <span className="ml-1 chip bg-mint-50 text-[11px] text-mint-700 ring-1 ring-mint-200">24시간</span>}
        </span>
      ) : (
        <span className="text-ink-500">자료에 등록된 시간 없음 — 시설 운영시간 확인</span>
      ),
    },
    {
      k: "연락처",
      v: s.tel ? (
        <a href={`tel:${s.tel.replace(/[^0-9+]/g, "")}`} className="font-semibold text-mint-700 hover:underline">
          {s.tel}
        </a>
      ) : (
        <span className="text-ink-500">운영기관 앱·고객센터 확인</span>
      ),
    },
  ];

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: s.sido, href: absUrl(`/region/${s.sidoSlug}`) },
            { name: s.sigungu, href: absUrl(`/region/${s.sidoSlug}/${s.sigunguSlug}`) },
            { name: s.name, href: absUrl(`/station/${s.slug}`) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ElectricVehicleChargingStation",
            "@id": absUrl(`/station/${s.slug}#station`),
            name: s.name,
            url: absUrl(`/station/${s.slug}`),
            address: {
              "@type": "PostalAddress",
              streetAddress: s.address,
              addressLocality: s.sigungu,
              addressRegion: s.sidoFull,
              addressCountry: "KR",
            },
            ...(s.lat && s.lng ? { geo: { "@type": "GeoCoordinates", latitude: s.lat, longitude: s.lng } } : {}),
            ...(s.tel ? { telephone: s.tel } : {}),
            ...(s.hours ? { openingHours: s.hours } : {}),
            description: `${s.sido} ${s.sigungu} ${s.name}. ${speedLabel(s)}. 운영기관 ${s.operator}. 커넥터 ${connectorLabel(
              s.connectors
            )}.`,
          },
          faqJsonLd(faqs),
        ]}
      />

      <Breadcrumb
        items={[
          { name: "홈", href: "/" },
          { name: s.sido, href: `/region/${s.sidoSlug}` },
          { name: s.sigungu, href: `/region/${s.sidoSlug}/${s.sigunguSlug}` },
          { name: s.name },
        ]}
      />

      <header className="mt-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {s.fast > 0 && <span className="chip bg-deep-900 text-mint-200">급속 {s.fast}기</span>}
          {s.slow > 0 && <span className="chip bg-ink-100 text-ink-700">완속 {s.slow}기</span>}
          {s.ultra > 0 && <span className="chip bg-volt-50 text-volt-700 ring-1 ring-volt-200">100kW 이상 {s.ultra}기</span>}
          {is24h(s) && <span className="chip bg-mint-50 text-mint-700 ring-1 ring-mint-200">24시간</span>}
        </div>
        <h1 className="mt-2 text-[25px] font-extrabold leading-tight text-deep-900 sm:text-[33px]">{s.name}</h1>
        <p className="mt-1 text-[14.5px] text-ink-500">
          {s.sido} {s.sigungu} · {s.address}
        </p>
      </header>

      <div className="mt-4 flex flex-wrap gap-2">
        <a href={naverMapUrl(s.name, s.address)} target="_blank" rel="nofollow noopener" className="btn-call !bg-mint-600">
          네이버지도로 보기
        </a>
        <a href={kakaoMapUrl(s.name, s.address)} target="_blank" rel="nofollow noopener" className="btn-ghost">
          카카오맵으로 보기
        </a>
        <a href={directionsUrl(s.name, s.lat, s.lng, s.address)} target="_blank" rel="nofollow noopener" className="btn-ghost">
          길찾기
        </a>
      </div>

      <dl className="mt-6 overflow-hidden rounded-2xl border border-ink-100 bg-white">
        {rows.map((r) => (
          <div key={r.k} className="flex gap-3 border-b border-ink-100 px-4 py-3 last:border-b-0">
            <dt className="w-[92px] shrink-0 text-[13px] font-semibold text-ink-500">{r.k}</dt>
            <dd className="min-w-0 flex-1 text-[14px] leading-relaxed text-deep-900">{r.v}</dd>
          </div>
        ))}
      </dl>

      <AdSlot slot="station-top" />

      <section className="mt-6 space-y-3 text-[15px] leading-[1.85] text-ink-700">
        <p>
          {s.name}은 {s.sido} {s.sigungu} {s.address}에 있는 {s.operator} 충전소입니다.{" "}
          {s.fast > 0
            ? `급속 충전기 ${s.fast}기${s.slow > 0 ? `와 완속 ${s.slow}기` : ""}가 있어 이동 중 짧게 충전하기에 적합합니다.`
            : `완속 충전기 ${s.slow}기가 있어 주차 중 충전하기에 적합합니다.`}{" "}
          커넥터는 {connectorLabel(s.connectors)}입니다.
          {s.powerMax ? ` 최대 출력은 ${s.powerMax}kW입니다.` : " 최대 출력은 자료에 표기되어 있지 않습니다."}
        </p>
        <p>
          {s.sigungu}에는 공용 충전소가 {n(sameArea)}곳 있습니다. 이 충전소가 점검 중이거나 대기 차량이 많다면 아래 주변
          충전소를 함께 확인하세요.
        </p>
      </section>

      <section className="mt-6 card p-5">
        <h2 className="text-[17px] font-extrabold text-deep-900">이용 팁</h2>
        <ul className="prose-ko mt-2 space-y-1.5 text-[14px]">
          <li>
            {s.fast > 0
              ? "급속 충전은 80%까지만 채우는 편이 효율적입니다. 80%를 넘으면 충전 속도가 크게 느려집니다."
              : "완속 충전은 4~10시간이 걸립니다. 주차 시간이 충분할 때 이용하고, 출발 시각에 맞춰 충전을 마무리하세요."}
          </li>
          <li>충전 시작 전 커넥터가 내 차량과 맞는지 확인하세요. 국내 전기차는 대부분 DC콤보(CCS1)를 사용합니다.</li>
          <li>충전이 끝난 뒤에는 차량을 바로 이동해 다른 이용자를 배려하세요. 일부 시설은 완충 후 주차 요금이 부과됩니다.</li>
          <li>{LIVE_NOTE}</li>
        </ul>
      </section>

      {nearby.length > 0 && (
        <section className="mt-8">
          <h2 className="text-[19px] font-extrabold text-deep-900">{s.sigungu} 주변 충전소</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {nearby.map((x) => (
              <StationCard key={x.slug} s={x} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <Faq items={faqs} title={`${s.name} 이용 안내`} />
      </section>

      <p className="mt-8 text-[13.5px] text-ink-500">
        {s.sido} 전체 충전소는{" "}
        <Link href={`/region/${s.sidoSlug}`} className="font-semibold text-deep-900 underline">
          {s.sido} 충전소 목록
        </Link>
        에서, {s.sigungu} 목록은{" "}
        <Link href={`/region/${s.sidoSlug}/${s.sigunguSlug}`} className="font-semibold text-deep-900 underline">
          {s.sigungu} 충전소 {n(sameArea)}곳
        </Link>
        에서 볼 수 있습니다.
      </p>

      <p className="mt-6 rounded-xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">{DATA_NOTE}</p>
    </div>
  );
}
