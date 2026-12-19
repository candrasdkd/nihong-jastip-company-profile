import { cleanReply } from '../chatReply';

describe('cleanReply', () => {
  it('mengembalikan rupiah ke pemisah titik tanpa menyentuh yen', () => {
    expect(cleanReply('¥1,950 ≈ Rp 222,000 – Rp 1,291,000')).toBe('¥1,950 ≈ Rp 222.000 – Rp 1.291.000');
    expect(cleanReply('Rp 154.000 per paket')).toBe('Rp 154.000 per paket');
  });

  it('membuang blok penalaran model', () => {
    expect(cleanReply('<think>hitung dulu</think>\nHalo Kak')).toBe('Halo Kak');
  });
});
