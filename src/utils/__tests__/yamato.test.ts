import { YAMATO_REGIONS, YAMATO_SIZES } from '../../data/yamato';
import { estimateYamato, findYamatoDestination, yamatoSizeFor } from '../yamato';

describe('data tarif Yamato', () => {
  it('47 prefektur, 12 wilayah, tiap ukuran punya 12 tarif', () => {
    expect(YAMATO_REGIONS).toHaveLength(12);
    expect(YAMATO_REGIONS.flatMap((r) => r.prefectures)).toHaveLength(47);
    YAMATO_SIZES.forEach((s) => expect(s.fares).toHaveLength(12));
  });
});

describe('findYamatoDestination', () => {
  it('mengenali romaji dan kanji', () => {
    expect(findYamatoDestination('tokyo')!.region.key).toBe('kanto');
    expect(findYamatoDestination('東京都')!.region.key).toBe('kanto');
    expect(findYamatoDestination('福岡')!.region.key).toBe('kyushu');
    expect(findYamatoDestination('Atlantis')).toBeNull();
  });
});

describe('yamatoSizeFor', () => {
  it('memakai yang lebih besar antara ukuran dan berat', () => {
    expect(yamatoSizeFor([20, 20, 20], 1)!.size).toBe(60);
    expect(yamatoSizeFor([20, 20, 20], 4)!.size).toBe(80);
    expect(yamatoSizeFor([30, 25, 20], 3)!.size).toBe(80);
    expect(yamatoSizeFor([60, 60, 60], 30)!.size).toBe(180);
  });
  it('di luar batas TA-Q-BIN → null', () => {
    expect(yamatoSizeFor([80, 80, 50], 10)).toBeNull();
    expect(yamatoSizeFor([20, 20, 20], 31)).toBeNull();
    expect(yamatoSizeFor([171, 10, 10], 5)).toBeNull();
    expect(yamatoSizeFor([0, 10, 10], 5)).toBeNull();
  });
});

describe('estimateYamato (dari Osaka)', () => {
  it('Tokyo ukuran 80 = ¥1.350', () => {
    expect(estimateYamato('Tokyo', [30, 25, 20], 3)!.fare).toBe(1350);
  });
  it('Hokkaido ukuran 60 = ¥1.920, Okinawa ukuran 200 = ¥8.860', () => {
    expect(estimateYamato('Hokkaido', [20, 20, 20], 1)!.fare).toBe(1920);
    expect(estimateYamato('Okinawa', [70, 70, 60], 20)!.fare).toBe(8860);
  });
  it('dalam Prefektur Osaka memakai tarif sesama prefektur, Kyoto tarif Kansai', () => {
    expect(estimateYamato('Osaka', [20, 20, 20], 1)!.fare).toBe(790);
    expect(estimateYamato('Kyoto', [20, 20, 20], 1)!.fare).toBe(940);
  });
});
