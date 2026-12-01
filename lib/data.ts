import fs from "node:fs";
import path from "node:path";
import type { Meta, Operator, Region, Station, Sigungu } from "./types";

// 충전소 3만 3천여 건은 타입 추론 비용이 커서 JSON import 대신 파일로 읽습니다.
// 모든 페이지는 빌드 시점에 정적으로 생성되므로 런타임 파일 접근은 일어나지 않습니다.
function readJson<T>(name: string): T {
  const file = path.join(process.cwd(), "data", name);
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

export const stations = readJson<Station[]>("stations.json");
export const regions = readJson<Region[]>("regions.json");
export const meta = readJson<Meta>("meta.json");
export const operators = readJson<Operator[]>("operators.json");

/** 상세 페이지가 만들어지는 충전소 */
export const detailStations = stations.filter((s) => s.detail);

const bySlug = new Map(stations.map((s) => [s.slug, s]));
const bySido = new Map<string, Station[]>();
for (const s of stations) {
  const arr = bySido.get(s.sidoSlug);
  if (arr) arr.push(s);
  else bySido.set(s.sidoSlug, [s]);
}

export function getRegion(sidoSlug: string): Region | undefined {
  return regions.find((r) => r.slug === sidoSlug);
}

export function getSigungu(sidoSlug: string, sigunguSlug: string): { region: Region; sigungu: Sigungu } | undefined {
  const region = getRegion(sidoSlug);
  if (!region) return undefined;
  const sigungu = region.sigungu.find((s) => s.slug === sigunguSlug);
  if (!sigungu) return undefined;
  return { region, sigungu };
}

export function stationsInSido(sidoSlug: string): Station[] {
  return bySido.get(sidoSlug) ?? [];
}

export function stationsInSigungu(sidoSlug: string, sigunguSlug: string): Station[] {
  return (bySido.get(sidoSlug) ?? []).filter((s) => s.sigunguSlug === sigunguSlug);
}

export function getStation(slug: string): Station | undefined {
  return bySlug.get(slug);
}

/** 급속 충전기가 많은 순서 */
export function byFastFirst(a: Station, b: Station): number {
  return b.fast - a.fast || b.chargers - a.chargers || a.name.localeCompare(b.name, "ko");
}

export function topFast(list: Station[], limit = 12): Station[] {
  return [...list].filter((s) => s.fast > 0).sort(byFastFirst).slice(0, limit);
}

export function topUltra(list: Station[], limit = 12): Station[] {
  return [...list].filter((s) => s.ultra > 0).sort((a, b) => b.ultra - a.ultra || b.chargers - a.chargers).slice(0, limit);
}

export function operatorStats(): { name: string; count: number; chargers: number }[] {
  return operators.map((o) => ({ name: o.name, count: o.count, chargers: o.chargers }));
}

export function getOperator(slug: string): Operator | undefined {
  return operators.find((o) => o.slug === slug);
}

/** 개별 페이지를 만드는 운영기관 (충전소 300곳 이상) */
export const operatorPages = operators.filter((o) => o.count >= 300);

function distanceKm(a: Station, b: Station): number {
  if (!a.lat || !a.lng || !b.lat || !b.lng) return Number.POSITIVE_INFINITY;
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/** 가까운 충전소 — 좌표가 있으면 거리순, 없으면 같은 시·군·구에서 급속 위주로 */
export function nearbyStations(p: Station, limit = 5): Station[] {
  const pool = stationsInSigungu(p.sidoSlug, p.sigunguSlug).filter((x) => x.slug !== p.slug);
  if (p.lat && p.lng) {
    const withCoords = pool.filter((x) => x.lat && x.lng);
    if (withCoords.length >= limit) {
      return withCoords
        .map((x) => ({ x, d: distanceKm(p, x) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, limit)
        .map((v) => v.x);
    }
  }
  return [...pool].sort(byFastFirst).slice(0, limit);
}

/** 지역 요약 문장에 쓰는 운영기관 상위 목록 */
export function topOperatorsIn(list: Station[], limit = 3): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const s of list) map.set(s.operator, (map.get(s.operator) ?? 0) + 1);
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ko"))
    .slice(0, limit);
}

/** 시설 구분 상위 */
export function topKindsIn(list: Station[], limit = 3): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const s of list) map.set(s.kind, (map.get(s.kind) ?? 0) + 1);
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ko"))
    .slice(0, limit);
}

export function percent(part: number, total: number): number {
  if (!total) return 0;
  return Math.round((part / total) * 100);
}
