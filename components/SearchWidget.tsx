"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type Row = [string, string, string, number, number, number, string];

type Props = {
  regions: { name: string; slug: string; count: number; fast: number }[];
};

const MAX = 12;

export default function SearchWidget({ regions }: Props) {
  const [data, setData] = useState<Row[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [sido, setSido] = useState("all");
  const [fastOnly, setFastOnly] = useState(false);
  const [ultraOnly, setUltraOnly] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const started = useRef(false);

  const load = () => {
    if (started.current) return;
    started.current = true;
    setLoading(true);
    fetch("/data/station-index.json")
      .then((r) => r.json())
      .then((rows: Row[]) => setData(rows))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (q || sido !== "all" || fastOnly || ultraOnly) load();
  }, [q, sido, fastOnly, ultraOnly]);

  const results = useMemo(() => {
    if (!data) return [];
    const needle = q.trim().toLowerCase();
    const out: Row[] = [];
    for (const row of data) {
      if (sido !== "all" && row[1] !== sido) continue;
      if (fastOnly && row[3] === 0) continue;
      if (ultraOnly && row[5] === 0) continue;
      if (needle) {
        const hay = `${row[0]} ${row[1]} ${row[2]}`.toLowerCase();
        if (!hay.includes(needle)) continue;
      } else if (!fastOnly && !ultraOnly && sido === "all") {
        continue;
      }
      out.push(row);
      if (out.length >= 200) break;
    }
    return out;
  }, [data, q, sido, fastOnly, ultraOnly]);

  const shown = expanded ? results.slice(0, 60) : results.slice(0, MAX);
  const idle = !q && sido === "all" && !fastOnly && !ultraOnly;

  return (
    <section aria-label="충전소 검색" className="card p-4 sm:p-5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          load();
        }}
      >
        <label htmlFor="q" className="text-[13px] font-bold text-deep-900">
          충전소 이름·지역으로 찾기
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            id="q"
            type="search"
            value={q}
            onFocus={load}
            onChange={(e) => {
              setQ(e.target.value);
              setExpanded(false);
            }}
            placeholder="예: 강남구, 휴게소, 주민센터"
            className="h-12 w-full rounded-xl border border-ink-300 bg-white px-3.5 text-[15px] text-ink-900 placeholder:text-ink-500/70 focus:border-mint-500 focus:outline-none"
            autoComplete="off"
          />
          <button type="submit" className="btn-call shrink-0 !px-4">
            검색
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            aria-label="시·도 선택"
            value={sido}
            onChange={(e) => {
              setSido(e.target.value);
              setExpanded(false);
            }}
            className="h-10 rounded-xl border border-ink-300 bg-white px-2.5 text-[13.5px] font-semibold text-ink-700"
          >
            <option value="all">전국</option>
            {regions.map((r) => (
              <option key={r.slug} value={r.name}>
                {r.name} ({r.count.toLocaleString("ko-KR")})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setFastOnly((v) => !v);
              setExpanded(false);
            }}
            aria-pressed={fastOnly}
            className={`chip h-10 border px-3 ${
              fastOnly ? "border-deep-900 bg-deep-900 text-white" : "border-ink-300 bg-white text-ink-700"
            }`}
          >
            급속만
          </button>
          <button
            type="button"
            onClick={() => {
              setUltraOnly((v) => !v);
              setExpanded(false);
            }}
            aria-pressed={ultraOnly}
            className={`chip h-10 border px-3 ${
              ultraOnly ? "border-volt-600 bg-volt-600 text-white" : "border-ink-300 bg-white text-ink-700"
            }`}
          >
            100kW 이상
          </button>
        </div>
      </form>

      <div aria-live="polite" className="mt-3">
        {loading && <p className="text-[13px] text-ink-500">충전소 목록을 불러오는 중…</p>}
        {!loading && idle && (
          <p className="text-[13px] leading-relaxed text-ink-500">
            지역 이름(예: 수원시)이나 시설 이름(예: 휴게소, 주민센터)을 입력하면 전국 충전소를 찾아 줍니다.
          </p>
        )}
        {!loading && !idle && results.length === 0 && (
          <p className="text-[13px] text-ink-500">
            조건에 맞는 충전소가 없습니다. 아래 지역별 페이지에서 시·군·구를 골라 보세요.
          </p>
        )}
        {shown.length > 0 && (
          <ul className="divide-y divide-ink-100 overflow-hidden rounded-xl border border-ink-100">
            {shown.map((row, i) => {
              const [name, sidoName, sigungu, fast, slow, ultra, slug] = row;
              const inner = (
                <>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14.5px] font-bold text-deep-900">{name}</p>
                    <p className="text-[12px] text-ink-500">
                      {sidoName} {sigungu} · 급속 {fast} · 완속 {slow}
                      {ultra > 0 ? ` · 100kW+ ${ultra}` : ""}
                    </p>
                  </div>
                  <span className="shrink-0 text-[12px] text-ink-500">{slug ? "상세 →" : "지역 →"}</span>
                </>
              );
              return (
                <li key={`${name}-${sigungu}-${i}`}>
                  {slug ? (
                    <Link href={`/station/${slug}`} className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-mint-50">
                      {inner}
                    </Link>
                  ) : (
                    <Link
                      href={`/region/${regions.find((r) => r.name === sidoName)?.slug ?? "seoul"}`}
                      className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-mint-50"
                    >
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {results.length > MAX && !expanded && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-2 w-full rounded-xl border border-ink-100 bg-white py-2.5 text-[13px] font-semibold text-deep-900"
          >
            결과 {results.length}곳 더 보기
          </button>
        )}
      </div>
    </section>
  );
}
