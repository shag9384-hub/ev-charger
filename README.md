# 전기차찾기 (ev.gonggongmap.com)

공공데이터로 만든 전국 전기차 충전소 찾기 사이트입니다. 급속·완속 충전소를 시·도, 시·군·구, 충전 속도, 시설 종류,
운영기관별로 보여 주고 정적 페이지 약 2,000개를 생성합니다.

## 데이터

| 파일 | 출처 | 기준일 | 규모 |
| --- | --- | --- | --- |
| `raw/env_stations_20221027.csv` | 한국환경공단 「전기차 충전소 위치 및 운영정보」(공공데이터포털 15119741) | 2022-10-27 | 충전기 190,498행 |
| `raw/kepco_stations_20251231.csv` | 한국전력공사 「충전소의 위치 및 현황 정보」(공공데이터포털 15039545) | 2025-12-31 | 충전소 4,394행 |

`npm run data` (또는 `python3 scripts/build_data.py`)를 실행하면 다음이 만들어집니다.

- `data/stations.json` — 공용 충전소 33,954곳 (충전기 98,481기)
- `data/regions.json` — 16개 시·도 / 229개 시·군·구 집계
- `data/operators.json`, `data/meta.json`
- `public/data/station-index.json` — 브라우저 검색용 색인

정리 원칙은 `scripts/build_data.py` 상단 주석에 적어 두었습니다. 이용이 제한된 충전기는 제외하고, 없는 값(좌표·이용시간)은
추정하지 않습니다.

## 개발

```bash
npm install
npm run dev
npm run build && npm start
```

## 환경변수

`.env.example` 참고. 애드센스 게시자 ID는 코드 기본값(`ca-pub-6276301031742679`)이 있어 설정하지 않아도 되고,
광고 단위 ID(`NEXT_PUBLIC_ADSENSE_UNIT_CLIENT`)를 넣어야 실제 광고 슬롯이 렌더링됩니다.
