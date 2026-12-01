export type Station = {
  slug: string;
  name: string;
  kind: string;
  kindSmall: string;
  sido: string;
  sidoFull: string;
  sidoSlug: string;
  sigungu: string;
  sigunguSlug: string;
  address: string;
  operator: string;
  operatorBig: string;
  chargers: number;
  fast: number;
  slow: number;
  ultra: number;
  powerMax: number | null;
  connectors: string[];
  lat: number | null;
  lng: number | null;
  hours: string | null;
  tel: string | null;
  detail: boolean;
};

export type Sigungu = {
  name: string;
  slug: string;
  count: number;
  chargers: number;
  fast: number;
  slow: number;
  ultra: number;
};

export type Region = {
  name: string;
  fullName: string;
  slug: string;
  count: number;
  chargers: number;
  fast: number;
  slow: number;
  ultra: number;
  sigungu: Sigungu[];
};

export type Operator = {
  name: string;
  slug: string;
  count: number;
  chargers: number;
};

export type Meta = {
  sourcePrimary: string;
  sourcePrimaryUrl: string;
  sourcePrimaryDate: string;
  sourceSecondary: string;
  sourceSecondaryUrl: string;
  sourceSecondaryDate: string;
  collectedAt: string;
  rawChargers: number;
  restrictedChargers: number;
  stations: number;
  chargers: number;
  fast: number;
  slow: number;
  ultra: number;
  detail: number;
  withCoords: number;
  withHours: number;
  enrichedKepco: number;
  sidoCount: number;
  sigunguCount: number;
  operatorCount: number;
};
