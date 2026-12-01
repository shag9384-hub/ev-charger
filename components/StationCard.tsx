import Link from "next/link";
import type { Station } from "@/lib/types";
import { kakaoMapUrl, naverMapUrl } from "@/lib/site";
import { connectorLabel, is24h, n, powerLabel, speedLabel } from "@/lib/text";
import { FastIcon } from "./Header";

function badges(s: Station) {
  const list: { text: string; cls: string }[] = [];
  if (s.fast > 0) list.push({ text: `급속 ${s.fast}`, cls: "bg-deep-900 text-mint-200" });
  if (s.ultra > 0) list.push({ text: "100kW+", cls: "bg-volt-50 text-volt-700 ring-1 ring-volt-200" });
  if (is24h(s)) list.push({ text: "24시간", cls: "bg-mint-50 text-mint-700 ring-1 ring-mint-200" });
  if (s.fast === 0) list.push({ text: "완속", cls: "bg-ink-100 text-ink-700" });
  return list;
}

export default function StationCard({ s, showAddress = true }: { s: Station; showAddress?: boolean }) {
  const nameEl = s.detail ? (
    <Link href={`/station/${s.slug}`} className="hover:underline underline-offset-4">
      {s.name}
    </Link>
  ) : (
    <span>{s.name}</span>
  );

  return (
    <article className="card flex h-full flex-col p-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {badges(s).map((b) => (
          <span key={b.text} className={`chip ${b.cls}`}>
            {b.text}
          </span>
        ))}
        <span className="ml-auto max-w-[45%] truncate text-[12px] text-ink-500">{s.sigungu}</span>
      </div>

      <h3 className="mt-2 text-[16.5px] font-extrabold leading-snug text-deep-900">{nameEl}</h3>
      {showAddress && <p className="mt-1 text-[12.5px] leading-relaxed text-ink-500">{s.address}</p>}

      <p className="mt-2 text-[13px] font-semibold text-deep-900">
        {s.fast > 0 && s.slow > 0 ? `급속 ${s.fast}기 · 완속 ${s.slow}기` : s.fast > 0 ? `급속 ${s.fast}기` : `완속 ${s.slow}기`}
        <span className="ml-1.5 font-normal text-ink-500">· {powerLabel(s)} · {s.operator}</span>
      </p>
      <p className="mt-1 flex items-start gap-1 text-[12px] text-ink-500">
        <FastIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-600" />
        <span>{connectorLabel(s.connectors)}</span>
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
        <a
          href={naverMapUrl(s.name, s.address)}
          target="_blank"
          rel="nofollow noopener"
          className="rounded-lg bg-mint-50 px-3 py-2 text-[12.5px] font-bold text-mint-700 ring-1 ring-mint-200"
        >
          네이버지도
        </a>
        <a
          href={kakaoMapUrl(s.name, s.address)}
          target="_blank"
          rel="nofollow noopener"
          className="rounded-lg bg-white px-3 py-2 text-[12.5px] font-bold text-ink-700 ring-1 ring-ink-300"
        >
          카카오맵
        </a>
        {s.detail && (
          <Link
            href={`/station/${s.slug}`}
            className="ml-auto self-center px-1 text-[12.5px] font-bold text-deep-900 hover:underline"
          >
            상세 →
          </Link>
        )}
      </div>
    </article>
  );
}

export type StationSlim = Pick<Station, "slug" | "name" | "operator" | "kindSmall" | "fast" | "slow" | "address" | "detail">;

export function StationRow({ s }: { s: StationSlim }) {
  return (
    <li className="flex items-center gap-2.5 px-3.5 py-2.5">
      <div className="min-w-0 flex-1">
        {s.detail ? (
          <Link href={`/station/${s.slug}`} className="block truncate text-[14.5px] font-bold text-deep-900 hover:underline">
            {s.name}
          </Link>
        ) : (
          <p className="truncate text-[14.5px] font-bold text-deep-900">{s.name}</p>
        )}
        <p className="truncate text-[11.5px] text-ink-500">
          {s.operator} · {s.kindSmall}
        </p>
      </div>
      <span className={`shrink-0 text-[12px] font-semibold ${s.fast > 0 ? "text-deep-900" : "text-ink-500"}`}>
        {s.fast > 0 && s.slow > 0 ? `급속 ${s.fast}기 · 완속 ${s.slow}기` : s.fast > 0 ? `급속 ${s.fast}기` : `완속 ${s.slow}기`}
      </span>
      <a
        href={kakaoMapUrl(s.name, s.address)}
        target="_blank"
        rel="nofollow noopener"
        className="shrink-0 text-[12px] font-bold text-mint-700 hover:underline"
      >
        지도
      </a>
    </li>
  );
}

export function miniStat(label: string, value: string) {
  return (
    <div className="card px-3 py-3 text-center">
      <p className="text-[12px] text-ink-500">{label}</p>
      <p className="mt-0.5 text-[19px] font-extrabold text-deep-900">{value}</p>
    </div>
  );
}

export { n };
