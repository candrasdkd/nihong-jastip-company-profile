/**
 * Rapikan balasan model sebelum dikirim ke pengunjung:
 * - buang blok penalaran <think> yang kadang ikut tertulis oleh model tertentu;
 * - kembalikan format rupiah ke pemisah titik (model suka menggantinya jadi koma di bahasa Inggris/Jepang).
 */
export const cleanReply = (text: string): string =>
  text
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/Rp\s?\d{1,3}(?:,\d{3})+(?!\d)/g, (m) => m.replace(/,/g, '.'))
    .trim();
