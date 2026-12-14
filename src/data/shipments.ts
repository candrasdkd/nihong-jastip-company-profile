import { Language } from '../types';

// Galeri bukti pengiriman — foto & video asli dari bagasi tim.
// File ada di /public/images/shipments/. Untuk menambah: taruh file di sana (resize ±1400px),
// lalu tambahkan entri di bawah. `w`/`h` = ukuran asli file (dipakai untuk rasio tampilan).

export type ShipmentDirection = 'jp-id' | 'id-jp';

interface MediaBase {
  dir: ShipmentDirection;
  caption: Record<Language, string>;
}

export type ShipmentMedia =
  | (MediaBase & { type: 'video'; src: string; poster: string; w: number; h: number })
  | (MediaBase & { type: 'image'; src: string; w: number; h: number });

const IMG = '/images/shipments';

export const shipmentGallery: ShipmentMedia[] = [
  {
    type: 'video', src: `${IMG}/unboxing-jp-id.mp4`, poster: `${IMG}/unboxing-jp-id-poster.jpg`, w: 720, h: 1280, dir: 'jp-id',
    caption: { id: 'Isi satu flight dari Osaka', en: 'One flight’s worth from Osaka', jp: '大阪からの1便分' }
  },
  {
    type: 'image', src: `${IMG}/wafer-cokelat-id.jpg`, w: 1400, h: 788, dir: 'id-jp',
    caption: { id: 'Wafer & cokelat Indonesia', en: 'Indonesian wafers & chocolate', jp: 'インドネシアのウエハース・チョコ' }
  },
  {
    type: 'image', src: `${IMG}/snack-indonesia.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Mi instan, kopi & jajanan Indonesia', en: 'Instant noodles, coffee & Indonesian snacks', jp: 'インスタント麺・コーヒー・インドネシアのお菓子' }
  },
  {
    type: 'image', src: `${IMG}/uniqlo-kamera-jp.jpg`, w: 788, h: 1400, dir: 'jp-id',
    caption: { id: 'Fashion, kamera & camilan kucing', en: 'Fashion, a camera & cat treats', jp: 'ファッション・カメラ・猫のおやつ' }
  },
  {
    type: 'image', src: `${IMG}/jersey-baseball.jpg`, w: 1400, h: 788, dir: 'id-jp',
    caption: { id: 'Jersey custom', en: 'Custom jerseys', jp: 'オーダーメイドのユニフォーム' }
  },
  {
    type: 'video', src: `${IMG}/fashion-gadget-jp-id.mp4`, poster: `${IMG}/fashion-gadget-jp-id-poster.jpg`, w: 720, h: 1280, dir: 'jp-id',
    caption: { id: 'Fashion, gadget, sepatu & snack', en: 'Fashion, gadgets, shoes & snacks', jp: 'ファッション・ガジェット・靴・お菓子' }
  },
  {
    type: 'image', src: `${IMG}/seblak-makeup-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Seblak instan, mi & makeup', en: 'Instant seblak, noodles & makeup', jp: 'セブラック・麺・コスメ' }
  },
  {
    type: 'image', src: `${IMG}/paket-kardus-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Paket siap berangkat ke Jepang', en: 'Parcels ready to fly to Japan', jp: '日本へ出発準備OKの荷物' }
  },
  {
    type: 'image', src: `${IMG}/seragam-polo.jpg`, w: 1400, h: 788, dir: 'id-jp',
    caption: { id: 'Seragam polo custom', en: 'Custom polo uniforms', jp: 'オーダーメイドのポロシャツ' }
  },
  {
    type: 'image', src: `${IMG}/kerupuk-seblak-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Kerupuk & bahan seblak', en: 'Crackers & seblak ingredients', jp: 'クルプック・セブラックの材料' }
  },
  {
    type: 'image', src: `${IMG}/bumbu-susu-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Bumbu dapur, susu & sambal', en: 'Spices, milk & sambal', jp: '調味料・粉ミルク・サンバル' }
  },
  {
    type: 'video', src: `${IMG}/snack-sneakers-jp-id.mp4`, poster: `${IMG}/snack-sneakers-jp-id-poster.jpg`, w: 720, h: 1280, dir: 'jp-id',
    caption: { id: 'Snack, skincare & sneakers', en: 'Snacks, skincare & sneakers', jp: 'お菓子・スキンケア・スニーカー' }
  },
  {
    type: 'image', src: `${IMG}/jersey-custom-id.jpg`, w: 1400, h: 788, dir: 'id-jp',
    caption: { id: 'Jersey tim custom', en: 'Custom team jerseys', jp: 'オーダーメイドのチームユニフォーム' }
  },
  {
    type: 'image', src: `${IMG}/hijab-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Hijab brand lokal', en: 'Local-brand hijabs', jp: 'インドネシアブランドのヒジャブ' }
  },
  {
    type: 'image', src: `${IMG}/buku-anak-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Buku anak & fashion muslim', en: 'Children’s books & modest wear', jp: '子ども向けの本・ムスリムファッション' }
  },
  {
    type: 'image', src: `${IMG}/kue-kering-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Kue kering, wafer & mi instan', en: 'Cookies, wafers & instant noodles', jp: 'クッキー・ウエハース・インスタント麺' }
  },
  {
    type: 'image', src: `${IMG}/jersey-bola.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Jersey bola custom', en: 'Custom football jerseys', jp: 'オーダーメイドのサッカーユニフォーム' }
  },
  {
    type: 'image', src: `${IMG}/bumbu-mainan-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Bumbu instan & mainan edukasi', en: 'Instant spices & learning toys', jp: 'インスタント調味料・知育玩具' }
  },
  {
    type: 'image', src: `${IMG}/skincare-kerupuk-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Skincare, kerupuk & kebutuhan harian', en: 'Skincare, crackers & daily needs', jp: 'スキンケア・クルプック・日用品' }
  },
  {
    type: 'image', src: `${IMG}/snack-campur-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Snack, mi & fashion', en: 'Snacks, noodles & fashion', jp: 'お菓子・麺・ファッション' }
  },
  {
    type: 'image', src: `${IMG}/hijab-2-id.jpg`, w: 788, h: 1400, dir: 'id-jp',
    caption: { id: 'Hijab brand lokal', en: 'Local-brand hijabs in bulk', jp: 'インドネシアブランドのヒジャブ（まとめ買い）' }
  },
];

/** Jumlah item yang tampil di desktop sebelum tombol "Lihat semua". */
export const GALLERY_PREVIEW = 9;

/** Angka yang bisa dihitung dari bukti transfer. Set ke null untuk menyembunyikan. */
export const orderStats: { orders: number | null; flights: number | null; year: number } = {
  orders: 500, // total pengiriman (500+)
  flights: 20, // jumlah flight tahun ini
  year: 2026,
};
