/**
 * Tarif resmi Yamato TA-Q-BIN (宅急便) untuk paket yang dikirim DARI Kansai (gudang Osaka).
 * Sumber: https://www.kuronekoyamato.co.jp/ytc/search/estimate/ichiran.html (blok 発地: 関西),
 * harga tunai (現金), yen, sudah termasuk pajak. Dicek 19 Des 2026.
 * Kalau Yamato merevisi tarif, cukup perbarui angka di file ini.
 */
export const YAMATO_SOURCE_URL = 'https://www.kuronekoyamato.co.jp/ytc/search/estimate/ichiran.html';
export const YAMATO_CHECKED_AT = '2026-12-19';

export type YamatoRegionKey =
  | 'hokkaido' | 'kita_tohoku' | 'minami_tohoku' | 'kanto' | 'shinetsu' | 'hokuriku'
  | 'chubu' | 'kansai' | 'chugoku' | 'shikoku' | 'kyushu' | 'okinawa';

export interface YamatoPrefecture { key: string; en: string; jp: string }
export interface YamatoRegion { key: YamatoRegionKey; en: string; jp: string; prefectures: YamatoPrefecture[] }

const p = (en: string, jp: string): YamatoPrefecture => ({ key: en.toLowerCase(), en, jp });

/** Pembagian wilayah menurut Yamato (urutannya sama dengan kolom tabel tarif). */
export const YAMATO_REGIONS: YamatoRegion[] = [
  { key: 'hokkaido', en: 'Hokkaido', jp: '北海道', prefectures: [p('Hokkaido', '北海道')] },
  { key: 'kita_tohoku', en: 'North Tohoku', jp: '北東北', prefectures: [p('Aomori', '青森県'), p('Akita', '秋田県'), p('Iwate', '岩手県')] },
  { key: 'minami_tohoku', en: 'South Tohoku', jp: '南東北', prefectures: [p('Miyagi', '宮城県'), p('Yamagata', '山形県'), p('Fukushima', '福島県')] },
  { key: 'kanto', en: 'Kanto', jp: '関東', prefectures: [p('Ibaraki', '茨城県'), p('Tochigi', '栃木県'), p('Gunma', '群馬県'), p('Saitama', '埼玉県'), p('Chiba', '千葉県'), p('Kanagawa', '神奈川県'), p('Tokyo', '東京都'), p('Yamanashi', '山梨県')] },
  { key: 'shinetsu', en: 'Shin-etsu', jp: '信越', prefectures: [p('Niigata', '新潟県'), p('Nagano', '長野県')] },
  { key: 'hokuriku', en: 'Hokuriku', jp: '北陸', prefectures: [p('Toyama', '富山県'), p('Ishikawa', '石川県'), p('Fukui', '福井県')] },
  { key: 'chubu', en: 'Chubu', jp: '中部', prefectures: [p('Shizuoka', '静岡県'), p('Aichi', '愛知県'), p('Mie', '三重県'), p('Gifu', '岐阜県')] },
  { key: 'kansai', en: 'Kansai', jp: '関西', prefectures: [p('Osaka', '大阪府'), p('Kyoto', '京都府'), p('Shiga', '滋賀県'), p('Nara', '奈良県'), p('Wakayama', '和歌山県'), p('Hyogo', '兵庫県')] },
  { key: 'chugoku', en: 'Chugoku', jp: '中国', prefectures: [p('Okayama', '岡山県'), p('Hiroshima', '広島県'), p('Yamaguchi', '山口県'), p('Tottori', '鳥取県'), p('Shimane', '島根県')] },
  { key: 'shikoku', en: 'Shikoku', jp: '四国', prefectures: [p('Kagawa', '香川県'), p('Tokushima', '徳島県'), p('Ehime', '愛媛県'), p('Kochi', '高知県')] },
  { key: 'kyushu', en: 'Kyushu', jp: '九州', prefectures: [p('Fukuoka', '福岡県'), p('Saga', '佐賀県'), p('Nagasaki', '長崎県'), p('Kumamoto', '熊本県'), p('Oita', '大分県'), p('Miyazaki', '宮崎県'), p('Kagoshima', '鹿児島県')] },
  { key: 'okinawa', en: 'Okinawa', jp: '沖縄', prefectures: [p('Okinawa', '沖縄県')] },
];

/** Prefektur gudang: tujuan di prefektur yang sama memakai 同一都道府県内運賃. */
export const YAMATO_ORIGIN_PREFECTURE = 'osaka';

export interface YamatoSize {
  size: number;      // batas jumlah panjang + lebar + tinggi (cm)
  maxKg: number;     // batas berat
  samePref: number;  // tarif dalam Prefektur Osaka
  fares: number[];   // tarif per wilayah, urut seperti YAMATO_REGIONS
}

export const YAMATO_SIZES: YamatoSize[] = [
  { size: 60, maxKg: 2, samePref: 790, fares: [1920, 1320, 1190, 1060, 1060, 940, 940, 940, 940, 940, 1060, 1460] },
  { size: 80, maxKg: 5, samePref: 1090, fares: [2200, 1610, 1480, 1350, 1350, 1230, 1230, 1230, 1230, 1230, 1350, 2070] },
  { size: 100, maxKg: 10, samePref: 1410, fares: [2510, 1920, 1790, 1650, 1650, 1530, 1530, 1530, 1530, 1530, 1650, 2710] },
  { size: 120, maxKg: 15, samePref: 1730, fares: [3120, 2460, 2310, 2170, 2170, 2040, 2040, 2040, 2040, 2040, 2170, 3360] },
  { size: 140, maxKg: 20, samePref: 2090, fares: [3810, 3100, 2930, 2780, 2780, 2630, 2630, 2630, 2630, 2630, 2780, 4030] },
  { size: 160, maxKg: 25, samePref: 2410, fares: [4180, 3480, 3320, 3160, 3160, 3020, 3020, 3020, 3020, 3020, 3160, 4680] },
  { size: 180, maxKg: 30, samePref: 3030, fares: [6820, 5060, 4900, 4480, 4480, 3680, 3680, 3680, 3680, 3680, 4480, 7210] },
  { size: 200, maxKg: 30, samePref: 3690, fares: [8410, 6380, 6220, 5410, 5410, 4470, 4470, 4470, 4470, 4470, 5410, 8860] },
];

/** Batas Yamato: satu sisi paling panjang 170 cm. */
export const YAMATO_MAX_SIDE_CM = 170;
