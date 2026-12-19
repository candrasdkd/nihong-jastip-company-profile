import { YAMATO_MAX_SIDE_CM, YAMATO_ORIGIN_PREFECTURE, YAMATO_REGIONS, YAMATO_SIZES, YamatoPrefecture, YamatoRegion, YamatoSize } from '../data/yamato';

export interface YamatoDestination { prefecture: YamatoPrefecture; region: YamatoRegion; regionIndex: number; samePrefecture: boolean }

/** Cari prefektur tujuan dari nama romaji ("Tokyo") atau kanji ("東京都" / "東京"). */
export const findYamatoDestination = (name: string): YamatoDestination | null => {
  const q = name.trim().toLowerCase();
  if (!q) return null;
  for (let i = 0; i < YAMATO_REGIONS.length; i++) {
    const region = YAMATO_REGIONS[i];
    const prefecture = region.prefectures.find((x) => x.key === q || x.jp === q || x.jp.replace(/[都府県]$/, '') === q);
    if (prefecture) return { prefecture, region, regionIndex: i, samePrefecture: prefecture.key === YAMATO_ORIGIN_PREFECTURE };
  }
  return null;
};

/** Tarif satu ukuran ke satu tujuan (dalam Prefektur Osaka memakai tarif sesama prefektur). */
export const yamatoFare = (size: YamatoSize, dest: YamatoDestination): number =>
  dest.samePrefecture ? size.samePref : size.fares[dest.regionIndex];

/**
 * Ukuran Yamato: kelas terkecil yang memenuhi jumlah tiga sisi DAN berat (dipakai yang lebih besar).
 * null kalau melebihi batas TA-Q-BIN (200 cm, 30 kg, atau satu sisi > 170 cm) atau input tidak valid.
 */
export const yamatoSizeFor = (dimsCm: number[], kg: number): YamatoSize | null => {
  if (dimsCm.length !== 3 || [...dimsCm, kg].some((n) => !Number.isFinite(n) || n <= 0)) return null;
  if (Math.max(...dimsCm) > YAMATO_MAX_SIDE_CM) return null;
  const sum = dimsCm.reduce((a, b) => a + b, 0);
  return YAMATO_SIZES.find((s) => sum <= s.size && kg <= s.maxKg) ?? null;
};

export interface YamatoEstimate { destination: YamatoDestination; size: YamatoSize; sumCm: number; fare: number }

/** Satu-satunya sumber hitungan ongkir Yamato dari gudang Osaka (dipakai kalkulator & chatbot). */
export const estimateYamato = (prefecture: string, dimsCm: number[], kg: number): YamatoEstimate | null => {
  const destination = findYamatoDestination(prefecture);
  const size = yamatoSizeFor(dimsCm, kg);
  if (!destination || !size) return null;
  return { destination, size, sumCm: dimsCm.reduce((a, b) => a + b, 0), fare: yamatoFare(size, destination) };
};
