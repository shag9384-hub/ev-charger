#!/usr/bin/env python3
"""
전국 전기차 충전소 원본 → 사이트용 정제 데이터.

입력
  raw/env_stations_20221027.csv   한국환경공단 「전기차 충전소 위치 및 운영정보」(전국전기차충전소표준데이터)
                                  충전기 1기 = 1행, 190,498행, 기준일 2022-10-27
  raw/kepco_stations_20251231.csv 한국전력공사 「충전소의 위치 및 현황 정보」(파일데이터 15039545)
                                  충전소 1곳 = 1행, 4,394행, 기준일 2025-12-31

출력
  data/stations.json   사이트에 수록한 충전소
  data/regions.json    시·도 / 시·군·구 트리와 집계
  data/meta.json       수록 현황·출처·기준일
  public/data/station-index.json  브라우저 검색용 압축 색인

규칙
  - '이용자제한'이 '이용가능'인 충전기만 수록한다(입주민 전용 등 이용 제한 충전기는 제외).
  - 값은 원본 그대로 옮긴다. 없는 값(좌표·운영시간)은 추정하지 않고 null로 둔다.
  - 한전 파일은 이름이 일치하는 충전소에 좌표·이용가능시간·연락처를 덧붙이는 데만 쓴다.
  - 시·도는 2026년 행정 명칭에 맞춘다(강원특별자치도·전북특별자치도·전남광주통합특별시).
"""
import csv
import json
import os
import re
import unicodedata
from collections import Counter, defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "raw")
DATA = os.path.join(ROOT, "data")
PUBLIC = os.path.join(ROOT, "public", "data")

ENV_FILE = os.path.join(RAW, "env_stations_20221027.csv")
KEPCO_FILE = os.path.join(RAW, "kepco_stations_20251231.csv")
ENV_DATE = "2022-10-27"
KEPCO_DATE = "2025-12-31"

CHO = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"]
JUNG = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi", "yu", "eu", "ui", "i"]
JONG = ["", "k", "k", "ks", "n", "nj", "nh", "t", "l", "lk", "lm", "lb", "ls", "lt", "lp", "lh", "m", "p", "ps", "t", "t", "ng", "t", "t", "k", "t", "p", "t"]


def romanize(text):
    out = []
    for ch in text:
        code = ord(ch)
        if 0xAC00 <= code <= 0xD7A3:
            idx = code - 0xAC00
            out.append(CHO[idx // 588] + JUNG[(idx % 588) // 28] + JONG[idx % 28])
        elif ch.isalnum() and ch.isascii():
            out.append(ch.lower())
        else:
            out.append(" ")
    return re.sub(r"\s+", " ", "".join(out)).strip()


def slugify(text, maxlen=32):
    s = romanize(text).replace(" ", "-")
    s = re.sub(r"[^a-z0-9-]", "", s)
    s = re.sub(r"-+", "-", s).strip("-")
    return s[:maxlen].strip("-")


def place_slug(text, maxlen=32):
    parts = []
    for token in text.split():
        m = re.match(r"^(.*?)(구|시|군|동|읍|면|리)$", token)
        if m and m.group(1):
            parts.append(slugify(m.group(1), maxlen) + "-" + romanize(m.group(2)))
        else:
            parts.append(slugify(token, maxlen))
    s = "-".join(p for p in parts if p)
    return re.sub(r"-+", "-", s)[:maxlen].strip("-")


# 원본 시·도 표기 → (표시 이름, 슬러그, 전체 이름)
SIDO = [
    ("서울특별시", "서울", "seoul"),
    ("부산광역시", "부산", "busan"),
    ("대구광역시", "대구", "daegu"),
    ("인천광역시", "인천", "incheon"),
    ("대전광역시", "대전", "daejeon"),
    ("울산광역시", "울산", "ulsan"),
    ("세종특별자치시", "세종", "sejong"),
    ("경기도", "경기", "gyeonggi"),
    ("강원도", "강원", "gangwon"),
    ("충청북도", "충북", "chungbuk"),
    ("충청남도", "충남", "chungnam"),
    ("전라북도", "전북", "jeonbuk"),
    ("전남광주통합특별시", "전남광주", "jeonnam-gwangju"),
    ("경상북도", "경북", "gyeongbuk"),
    ("경상남도", "경남", "gyeongnam"),
    ("제주특별자치도", "제주", "jeju"),
]
SIDO_ALIAS = {
    "광주광역시": "전남광주통합특별시",
    "전라남도": "전남광주통합특별시",
    "강원특별자치도": "강원도",
    "강원도": "강원도",
    "전북특별자치도": "전라북도",
    "전라북도": "전라북도",
    "세종시": "세종특별자치시",
}
SIDO_INFO = {name: (short, slug) for name, short, slug in SIDO}
ORDER = {name: i for i, (name, _s, _g) in enumerate(SIDO)}

# 2022년 원본에 남아 있는 옛 지명을 2026년 명칭으로 맞춘다.
SIDO_TEXT_FIX = [
    ("강원도", "강원특별자치도"),
    ("전라북도", "전북특별자치도"),
]


def fix_sido_in_text(text):
    for old, new in SIDO_TEXT_FIX:
        if text.startswith(old):
            return new + text[len(old):]
    return text


DISPLAY_FULL = {
    "강원도": "강원특별자치도",
    "전라북도": "전북특별자치도",
}

ADDR_SIDO = {
    "서울": "서울특별시",
    "부산": "부산광역시",
    "대구": "대구광역시",
    "인천": "인천광역시",
    "광주": "광주광역시",
    "대전": "대전광역시",
    "울산": "울산광역시",
    "세종": "세종특별자치시",
    "경기": "경기도",
    "강원": "강원도",
    "충북": "충청북도",
    "충남": "충청남도",
    "전북": "전라북도",
    "전남": "전라남도",
    "경북": "경상북도",
    "경남": "경상남도",
    "제주": "제주특별자치도",
}


def place_from_address(addr):
    """주소에서 (시·도, 시·군·구)를 뽑는다. 원본의 시도·군구 열이 주소와 어긋나는 행이 있어 주소를 우선한다."""
    toks = [t for t in re.split(r"\s+", addr) if t]
    if not toks:
        return None, None
    head = toks[0]
    sido = None
    for full in sorted([n for n, _s, _g in SIDO] + ["광주광역시", "전라남도", "강원특별자치도", "전북특별자치도", "세종시"], key=len, reverse=True):
        if head.startswith(full):
            sido = SIDO_ALIAS.get(full, full)
            break
    if not sido:
        for key, full in ADDR_SIDO.items():
            if head == key:
                sido = SIDO_ALIAS.get(full, full)
                break
    if not sido:
        return None, None
    sigungu = None
    if len(toks) > 1 and re.match(r"^.+?(시|군|구)$", toks[1]):
        sigungu = toks[1]
    return sido, sigungu


def norm_name(s):
    s = re.sub(r"\((주|유|사|재|협|법인)\)", "", s)
    s = re.sub(r"\s*(공용|업무용|직원용)$", "", s)
    s = re.sub(r"[\s\-_·.,()（）\[\]]", "", s)
    return s.lower()


def parse_power(text):
    m = re.search(r"(\d+)\s*kW", text or "")
    return int(m.group(1)) if m else None


def main():
    os.makedirs(DATA, exist_ok=True)
    os.makedirs(PUBLIC, exist_ok=True)

    raw = list(csv.DictReader(open(ENV_FILE, encoding="utf-8-sig")))
    total_chargers_all = len(raw)
    restricted = 0
    groups = defaultdict(list)
    for r in raw:
        if (r["이용자제한"] or "").strip() != "이용가능":
            restricted += 1
            continue
        addr = fix_sido_in_text((r["주소"] or "").strip())
        sido_raw = (r["시도"] or "").strip()
        sido_raw = SIDO_ALIAS.get(sido_raw, sido_raw)
        sigungu = (r["군구"] or "").strip()
        a_sido, a_sigungu = place_from_address(addr)
        if a_sido and a_sido in SIDO_INFO:
            sido_raw = a_sido
            if a_sigungu:
                sigungu = a_sigungu
        if sido_raw not in SIDO_INFO:
            continue
        if not sigungu:
            sigungu = SIDO_INFO[sido_raw][0] + "시"
        name = (r["충전소명"] or "").strip() or "이름 없는 충전소"
        groups[(sido_raw, sigungu, name, addr)].append(r)

    # 한전 파일: 이름 기준 보강용 색인
    kepco = list(csv.DictReader(open(KEPCO_FILE, encoding="cp949")))
    k_index = defaultdict(list)
    for k in kepco:
        toks = (k["충전소주소"] or "").split()
        sido_raw = SIDO_ALIAS.get(toks[0], toks[0]) if toks else ""
        k_index[(sido_raw, norm_name(k["충전소명"]))].append(k)

    used_slugs = set()
    stations = []
    enriched = 0
    for (sido_raw, sigungu, name, addr), rows in groups.items():
        sido_short, sido_slug = SIDO_INFO[sido_raw]
        if sigungu in ("세종특별자치시", "세종시"):
            sigungu = "세종시"
        sigungu_slug = place_slug(sigungu) or "etc"
        chargers = len(rows)
        fast = sum(1 for r in rows if r["기종(대)"] == "급속")
        slow = chargers - fast
        powers = [p for p in (parse_power(r["급속충전량"]) or parse_power(r["기종(소)"]) for r in rows) if p]
        ultra = sum(1 for p in powers if p >= 100)
        connectors = sorted({(r["충전기타입"] or "").strip() for r in rows if (r["충전기타입"] or "").strip()})
        op_small = Counter((r["운영기관(소)"] or "").strip() for r in rows).most_common(1)[0][0] or "미상"
        op_big = Counter((r["운영기관(대)"] or "").strip() for r in rows).most_common(1)[0][0] or "미상"
        kind = Counter((r["시설구분(대)"] or "").strip() for r in rows).most_common(1)[0][0] or "기타시설"
        kind_small = Counter((r["시설구분(소)"] or "").strip() for r in rows).most_common(1)[0][0] or "기타"

        lat = lng = None
        hours = None
        tel = None
        for k in k_index.get((sido_raw, norm_name(name)), []):
            try:
                lat = float(k["위도"])
                lng = float(k["경도"])
            except (TypeError, ValueError):
                lat = lng = None
            hours = (k["이용가능시간"] or "").strip() or None
            tel = (k["연락처"] or "").strip() or None
            enriched += 1
            break

        base = f"{sigungu_slug}-{slugify(name, 22)}".strip("-")
        slug = base or f"{sigungu_slug}-cs"
        n = 2
        while slug in used_slugs:
            slug = f"{base}-{n}"
            n += 1
        used_slugs.add(slug)

        stations.append({
            "slug": slug,
            "name": name,
            "kind": kind,
            "kindSmall": kind_small,
            "sido": sido_short,
            "sidoFull": DISPLAY_FULL.get(sido_raw, sido_raw),
            "sidoSlug": sido_slug,
            "sigungu": sigungu,
            "sigunguSlug": sigungu_slug,
            "address": addr,
            "operator": op_small,
            "operatorBig": op_big,
            "chargers": chargers,
            "fast": fast,
            "slow": slow,
            "ultra": ultra,
            "powerMax": max(powers) if powers else None,
            "connectors": connectors,
            "lat": lat,
            "lng": lng,
            "hours": hours,
            "tel": tel,
            "detail": False,
        })

    # 상세 페이지: 급속이 있거나 충전기가 많은 곳을 우선으로 1,700곳 내외
    stations.sort(key=lambda s: (s["sidoSlug"], s["sigunguSlug"], -s["fast"], -s["chargers"], s["name"]))
    ranked = sorted(
        stations,
        key=lambda s: (-s["fast"], -s["chargers"], -s["ultra"], s["name"]),
    )
    DETAIL_LIMIT = 1700
    for s in ranked:
        if len([x for x in stations if x["detail"]]) >= DETAIL_LIMIT:
            break
        if s["fast"] > 0 or s["chargers"] >= 4:
            s["detail"] = True

    # 지역 집계
    regions = []
    by_sido = defaultdict(list)
    for s in stations:
        by_sido[s["sidoSlug"]].append(s)

    for sido_raw, short, sido_slug in SIDO:
        items = by_sido.get(sido_slug, [])
        if not items:
            continue
        sg_map = defaultdict(list)
        for s in items:
            sg_map[(s["sigungu"], s["sigunguSlug"])].append(s)
        sigungu_list = []
        for (sg_name, sg_slug), sgs in sg_map.items():
            sigungu_list.append({
                "name": sg_name,
                "slug": sg_slug,
                "count": len(sgs),
                "chargers": sum(x["chargers"] for x in sgs),
                "fast": sum(x["fast"] for x in sgs),
                "slow": sum(x["slow"] for x in sgs),
                "ultra": sum(x["ultra"] for x in sgs),
            })
        sigungu_list.sort(key=lambda x: (-x["fast"], -x["chargers"], x["name"]))
        regions.append({
            "name": short,
            "fullName": DISPLAY_FULL.get(sido_raw, sido_raw),
            "slug": sido_slug,
            "count": len(items),
            "chargers": sum(x["chargers"] for x in items),
            "fast": sum(x["fast"] for x in items),
            "slow": sum(x["slow"] for x in items),
            "ultra": sum(x["ultra"] for x in items),
            "sigungu": sigungu_list,
        })
    regions.sort(key=lambda r: ORDER.get(r["fullName"], 99))

    ops = Counter()
    ops_chargers = Counter()
    for s in stations:
        ops[s["operator"]] += 1
        ops_chargers[s["operator"]] += s["chargers"]
    operators = [
        {"name": name, "slug": slugify(name) or "op", "count": ops[name], "chargers": ops_chargers[name]}
        for name, _c in ops.most_common()
    ]

    meta = {
        "sourcePrimary": "한국환경공단 「전기차 충전소 위치 및 운영정보」(전국전기차충전소표준데이터)",
        "sourcePrimaryUrl": "https://www.data.go.kr/data/15119741/fileData.do",
        "sourcePrimaryDate": ENV_DATE,
        "sourceSecondary": "한국전력공사 「충전소의 위치 및 현황 정보」",
        "sourceSecondaryUrl": "https://www.data.go.kr/data/15039545/fileData.do",
        "sourceSecondaryDate": KEPCO_DATE,
        "collectedAt": "2026-12-01",
        "rawChargers": total_chargers_all,
        "restrictedChargers": restricted,
        "stations": len(stations),
        "chargers": sum(s["chargers"] for s in stations),
        "fast": sum(s["fast"] for s in stations),
        "slow": sum(s["slow"] for s in stations),
        "ultra": sum(s["ultra"] for s in stations),
        "detail": sum(1 for s in stations if s["detail"]),
        "withCoords": sum(1 for s in stations if s["lat"]),
        "withHours": sum(1 for s in stations if s["hours"]),
        "enrichedKepco": enriched,
        "sidoCount": len(regions),
        "sigunguCount": sum(len(r["sigungu"]) for r in regions),
        "operatorCount": len([o for o in operators if o["count"] >= 5]),
    }

    json.dump(stations, open(os.path.join(DATA, "stations.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump(regions, open(os.path.join(DATA, "regions.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump(meta, open(os.path.join(DATA, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(operators[:40], open(os.path.join(DATA, "operators.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

    # 브라우저 검색용 색인: [이름, 시도, 시군구, 급속, 완속, 100kW이상, 슬러그|""]
    index = [
        [
            s["name"],
            s["sido"],
            s["sigungu"],
            s["fast"],
            s["slow"],
            s["ultra"],
            s["slug"] if s["detail"] else "",
        ]
        for s in sorted(stations, key=lambda x: (-x["fast"], -x["chargers"], x["name"]))
    ]
    json.dump(index, open(os.path.join(PUBLIC, "station-index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

    print(json.dumps({k: meta[k] for k in ("stations", "chargers", "fast", "slow", "ultra", "detail", "withCoords", "withHours", "enrichedKepco", "sidoCount", "sigunguCount")}, ensure_ascii=False, indent=1))
    print("index size", os.path.getsize(os.path.join(PUBLIC, "station-index.json")) // 1024, "KB")
    print("stations.json", os.path.getsize(os.path.join(DATA, "stations.json")) // 1024, "KB")


if __name__ == "__main__":
    main()
