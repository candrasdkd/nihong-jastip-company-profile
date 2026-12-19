"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Truck } from 'lucide-react';

import { Language } from '../../types';
import { YAMATO_MAX_SIDE_CM, YAMATO_SIZES, YAMATO_SOURCE_URL } from '../../data/yamato';
import { findYamatoDestination, yamatoFare, yamatoSizeFor } from '../../utils/yamato';
import { useJpyRate } from '../../hooks/useJpyRate';
import { openWhatsApp } from '../../utils/whatsapp';
import PrefecturePicker from '../UI/PrefecturePicker';

const DIM_KEYS = ['p', 'l', 't'] as const;

const YamatoCalculator: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = (id: string, en: string, jp: string) => (lang === 'id' ? id : lang === 'en' ? en : jp);
  const [pref, setPref] = useState('tokyo');
  const [dims, setDims] = useState<Record<(typeof DIM_KEYS)[number], string>>({ p: '30', l: '25', t: '20' });
  const [kg, setKg] = useState('3');
  const { rate, live } = useJpyRate();

  const dest = findYamatoDestination(pref)!;
  const dimNums = DIM_KEYS.map((k) => Number(dims[k]));
  const kgNum = Number(kg);
  const sumCm = dimNums.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const size = yamatoSizeFor(dimNums, kgNum);
  const filled = [...dimNums, kgNum].every((n) => Number.isFinite(n) && n > 0);
  const fare = size ? yamatoFare(size, dest) : null;

  const prefName = lang === 'jp' ? dest.prefecture.jp : dest.prefecture.en;
  const regionName = lang === 'jp' ? dest.region.jp : dest.region.en;
  const fmtYen = (n: number) => `¥${n.toLocaleString('en-US')}`;
  const fmtRp = (n: number) => `Rp ${(Math.round((n * rate) / 1000) * 1000).toLocaleString('id-ID')}`;
  const dimLabel = { p: t('Panjang', 'Length', '縦'), l: t('Lebar', 'Width', '横'), t: t('Tinggi', 'Height', '高さ') };
  const boxText = `${dimNums.join(' × ')} cm, ${kgNum} kg`;

  const sendQuote = () => {
    openWhatsApp(
      fare && size
        ? t(
            `Halo Nihong Jastip, saya mau kirim paket dari gudang Osaka ke ${prefName} via Yamato. Ukuran ${boxText} (size ${size.size}). Estimasi dari kalkulator: ${fmtYen(fare)}. Mohon konfirmasinya ya.`,
            `Hello Nihong Jastip, I'd like to ship a parcel from your Osaka warehouse to ${prefName} via Yamato. Box ${boxText} (size ${size.size}). Calculator estimate: ${fmtYen(fare)}. Please confirm.`,
            `Nihong Jastipさん、大阪倉庫から${prefName}へヤマトで荷物を送りたいです。サイズ: ${boxText}（${size.size}サイズ）。目安: ${fmtYen(fare)}。ご確認お願いします。`
          )
        : t(
            `Halo Nihong Jastip, saya mau kirim paket dari gudang Osaka ke ${prefName} via Yamato, tapi ukurannya di luar kalkulator (${boxText}). Mohon info ongkirnya ya.`,
            `Hello Nihong Jastip, I'd like to ship a parcel from your Osaka warehouse to ${prefName} via Yamato, but it is outside the calculator's range (${boxText}). Could you share the shipping cost?`,
            `Nihong Jastipさん、大阪倉庫から${prefName}へヤマトで荷物を送りたいのですが、サイズが計算範囲外です（${boxText}）。送料を教えてください。`
          )
    );
  };

  return (
    <section id="yamato" className="yamato">
      <div className="container">
        <motion.div
          className="section-heading split-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <span className="eyebrow">{t('Ongkir Yamato', 'Yamato shipping', 'ヤマト送料')}</span>
            <h2>{t('Dari gudang Osaka ke seluruh Jepang.', 'From our Osaka warehouse to anywhere in Japan.', '大阪倉庫から日本全国へ。')}</h2>
          </div>
          <p>{t('Barang dari Indonesia tiba di Osaka, lalu diteruskan ke alamatmu di Jepang lewat Yamato TA-Q-BIN. Pilih prefektur tujuan dan isi ukuran paket untuk melihat ongkir resminya.', 'Items from Indonesia land in Osaka, then go on to your address in Japan by Yamato TA-Q-BIN. Pick the destination prefecture and enter the parcel size to see the official fare.', 'インドネシアからの荷物は大阪に到着後、ヤマト宅急便で日本国内のご住所へお届けします。お届け先の都道府県と荷物のサイズを入力すると、公式運賃を確認できます。')}</p>
        </motion.div>

        <motion.div
          className="calc-card"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="calc-controls">
            <div className="calc-block">
              <span className="calc-label" id="yamato-pref-label">{t('Prefektur tujuan', 'Destination prefecture', 'お届け先の都道府県')}</span>
              <PrefecturePicker lang={lang} value={pref} onChange={setPref} labelledBy="yamato-pref-label" />
            </div>

            <div className="calc-block">
              <div className="calc-label-row">
                <span className="calc-label">{t('Ukuran & berat paket', 'Parcel size & weight', '荷物のサイズと重さ')}</span>
                <span className="yamato-sum">{t('Jumlah 3 sisi', 'Sum of 3 sides', '3辺合計')}: <b>{sumCm} cm</b></span>
              </div>
              <div className="yamato-dims">
                {DIM_KEYS.map((k) => (
                  <label key={k}>
                    <span>{dimLabel[k]} (cm)</span>
                    <input type="number" inputMode="decimal" min={1} max={YAMATO_MAX_SIDE_CM} value={dims[k]} onChange={(e) => setDims((d) => ({ ...d, [k]: e.target.value }))} />
                  </label>
                ))}
                <label>
                  <span>{t('Berat', 'Weight', '重さ')} (kg)</span>
                  <input type="number" inputMode="decimal" min={0.1} max={30} step="0.1" value={kg} onChange={(e) => setKg(e.target.value)} />
                </label>
              </div>
            </div>

            <div className="calc-block">
              <span className="calc-label">{t(`Tarif semua ukuran ke ${prefName}`, `All size fares to ${prefName}`, `${prefName}への全サイズ運賃`)}</span>
              <ul className="yamato-sizes">
                {YAMATO_SIZES.map((s) => (
                  <li key={s.size} className={size?.size === s.size ? 'on' : ''}>
                    <b>{s.size}</b>
                    <small>≤{s.size} cm · ≤{s.maxKg} kg</small>
                    <strong>{fmtYen(yamatoFare(s, dest))}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="calc-result" aria-live="polite">
            <span className="calc-route"><Truck size={13} aria-hidden="true" /> {t('Osaka', 'Osaka', '大阪')} → {prefName}</span>
            {fare && size ? (
              <>
                <span className="calc-result-label">{t(`Ongkir Yamato, size ${size.size}`, `Yamato fare, size ${size.size}`, `ヤマト運賃（${size.size}サイズ）`)}</span>
                <motion.strong key={`${pref}-${size.size}`} className="calc-total" initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                  {fmtYen(fare)}
                </motion.strong>
                <span className="calc-rp">≈ {fmtRp(fare)} <small className="yamato-fx">{live ? t('kurs live', 'live rate', 'ライブレート') : t('kurs perkiraan', 'estimated rate', '目安レート')}</small></span>
                <ul className="calc-notes">
                  <li>{dest.samePrefecture
                    ? t('Tujuan di Prefektur Osaka: tarif sesama prefektur', 'Destination within Osaka Prefecture: same-prefecture fare', '大阪府内のお届け：同一都道府県内運賃')
                    : t(`Wilayah tujuan Yamato: ${regionName}`, `Yamato destination zone: ${regionName}`, `ヤマトのお届け先エリア：${regionName}`)}</li>
                  <li>{t(`Size ${size.size}: jumlah 3 sisi maks. ${size.size} cm dan berat maks. ${size.maxKg} kg (dipakai yang lebih besar)`, `Size ${size.size}: 3 sides up to ${size.size} cm and up to ${size.maxKg} kg (the larger of the two applies)`, `${size.size}サイズ：3辺合計${size.size}cm以内・${size.maxKg}kg以内（大きい方を適用）`)}</li>
                  <li>{t('Tarif resmi Yamato per paket, sudah termasuk pajak', 'Official Yamato fare per parcel, tax included', 'ヤマト公式運賃（1個あたり・税込）')}</li>
                  <li>{t('Belum termasuk ongkos handcarry Indonesia → Jepang', 'Excludes the Indonesia → Japan handcarry cost', 'インドネシア→日本のハンドキャリー料金は含まれません')}</li>
                </ul>
              </>
            ) : (
              <>
                <span className="calc-result-label">{filled ? t('Di luar batas TA-Q-BIN', 'Outside TA-Q-BIN limits', '宅急便の規格外です') : t('Lengkapi ukuran & berat', 'Enter the size & weight', 'サイズと重さを入力してください')}</span>
                <strong className="calc-total calc-total-special">{filled ? t('Tanya admin', 'Ask admin', '要問い合わせ') : '¥—'}</strong>
                <span className="calc-rp">{boxText}</span>
                <ul className="calc-notes">
                  <li>{t(`Batas TA-Q-BIN: jumlah 3 sisi 200 cm, berat 30 kg, satu sisi ${YAMATO_MAX_SIDE_CM} cm`, `TA-Q-BIN limits: 3 sides 200 cm in total, 30 kg, ${YAMATO_MAX_SIDE_CM} cm on any one side`, `宅急便の上限：3辺合計200cm・30kg・1辺${YAMATO_MAX_SIDE_CM}cm`)}</li>
                  <li>{t('Paket lebih besar bisa dipecah atau dikirim dengan layanan lain, admin bantu carikan', 'Larger parcels can be split or sent with another service; our admin will help', 'これを超える荷物は分割や別サービスでの発送をご案内します')}</li>
                </ul>
              </>
            )}
            <button className="calc-cta" onClick={sendQuote}>
              <MessageCircle size={19} />
              {fare ? t('Kirim estimasi ke WhatsApp', 'Send this estimate on WhatsApp', 'この見積りをWhatsAppで送る') : t('Tanya ongkir ke admin', 'Ask the admin for the cost', '担当者に送料を問い合わせる')}
            </button>
          </div>
        </motion.div>

        <ul className="calc-disclaimer">
          <li>
            {t('Angka mengikuti tabel tarif resmi Yamato TA-Q-BIN dari wilayah Kansai (harga tunai, dicek Desember 2026). ', 'Figures follow the official Yamato TA-Q-BIN fare table from the Kansai region (cash price, checked December 2026). ', '金額はヤマト宅急便の関西発公式運賃表（現金価格・2026年12月確認）に基づきます。')}
            <a href={YAMATO_SOURCE_URL} target="_blank" rel="noopener noreferrer">{t('Lihat sumbernya', 'View the source', '出典を見る')}</a>
          </li>
          <li>{t('Paket dingin (Cool TA-Q-BIN) dan pengiriman berjam (Time Service) dikenakan biaya tambahan dari Yamato.', 'Chilled parcels (Cool TA-Q-BIN) and Time Service deliveries carry an extra Yamato fee.', 'クール宅急便・宅急便タイムサービスはヤマトの追加料金がかかります。')}</li>
          <li>{t('Ukuran final diukur di gudang setelah dipacking. Total final kami konfirmasi sebelum dikirim.', 'The final size is measured at the warehouse after packing. We confirm the final total before shipping.', '最終サイズは梱包後に倉庫で計測します。確定金額は発送前にご案内します。')}</li>
        </ul>
      </div>
    </section>
  );
};

export default YamatoCalculator;
