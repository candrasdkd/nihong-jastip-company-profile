import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Plane, Warehouse } from 'lucide-react';

import { Language } from '../../types';

const OSAKA = { x: 300, y: 200 };

const HUBS = [
  { name: 'Osaka', x: OSAKA.x, y: OSAKA.y, side: 'jp' },
  { name: 'Jakarta', x: 740, y: 120, side: 'id' },
  { name: 'Depok', x: 790, y: 235, side: 'id' },
] as const;

// Kota tujuan Yamato (contoh kota besar — Yamato menjangkau seluruh Jepang).
const JP_CITIES = [
  { name: 'Sapporo', x: 190, y: 62 },
  { name: 'Tokyo', x: 150, y: 138 },
  { name: 'Nagoya', x: 150, y: 218 },
  { name: 'Fukuoka', x: 175, y: 296 },
  { name: 'Okinawa', x: 265, y: 352 },
] as const;

const arc = (x: number, y: number) => `M${OSAKA.x} ${OSAKA.y} Q ${(OSAKA.x + x) / 2} ${Math.min(OSAKA.y, y) - 120} ${x} ${y}`;
const road = (x: number, y: number) => `M${OSAKA.x} ${OSAKA.y} L ${x} ${y}`;

const Hubs: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = (id: string, en: string, jp: string) => (lang === 'id' ? id : lang === 'en' ? en : jp);
  const dest = HUBS.slice(1);

  return (
    <section id="hubs" className="hubs">
      <div className="container">
        <motion.div
          className="section-heading split-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <span className="eyebrow">{t('Jalur & hub kami', 'Our route & hubs', 'ルートと拠点')}</span>
            <h2>{t('Satu gudang di Osaka, menjangkau seluruh Jepang.', 'One Osaka warehouse, reaching all of Japan.', '大阪の倉庫から、日本全国へ。')}</h2>
          </div>
          <p>{t('Dari Jepang, semua barang dikumpulkan dulu di gudang Osaka, dibawa di bagasi tim kami, lalu diteruskan lewat hub Jakarta dan Depok. Dari Indonesia, barang tiba di Osaka lalu dikirim ke kota mana pun di Jepang via Yamato.', 'From Japan, every item is first gathered at our Osaka warehouse, carried in our team luggage, then passed on through our Jakarta and Depok hubs. From Indonesia, items land in Osaka and ship anywhere in Japan via Yamato.', '日本からの商品はすべて大阪倉庫に集め、スタッフの手荷物でジャカルタ・デポックの拠点へ。インドネシアからの荷物は大阪到着後、ヤマト運輸で日本全国へお届けします。')}</p>
        </motion.div>

        <motion.div
          className="hubs-map"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <svg viewBox="0 10 900 380" role="img" aria-label={t('Rute Osaka ke Jakarta dan Depok, serta pengiriman Yamato dari Osaka ke seluruh Jepang', 'Route from Osaka to Jakarta and Depok, plus Yamato delivery from Osaka across Japan', '大阪からジャカルタ・デポックへのルートと、大阪から日本全国へのヤマト配送')}>
            <defs>
              {dest.map((h) => (
                <path key={h.name} id={`route-${h.name}`} d={arc(h.x, h.y)} />
              ))}
              {JP_CITIES.map((c) => (
                <path key={c.name} id={`yamato-${c.name}`} d={road(c.x, c.y)} />
              ))}
            </defs>
            <text className="hubs-region" x="40" y="34">{t('JEPANG', 'JAPAN', '日本')}</text>
            <text className="hubs-more" x="40" y="386">{t('+ seluruh 47 prefektur', '+ all 47 prefectures', '＋全47都道府県')}</text>
            <text className="hubs-region" x="860" y="370" textAnchor="end">{t('INDONESIA', 'INDONESIA', 'インドネシア')}</text>
            {JP_CITIES.map((c) => (
              <use key={c.name} href={`#yamato-${c.name}`} className="hubs-road" />
            ))}
            {dest.map((h) => (
              <use key={h.name} href={`#route-${h.name}`} className="hubs-line" />
            ))}
            {JP_CITIES.map((c, i) => (
              <g key={`truck-${c.name}`} className="hubs-truck">
                <rect x="-6" y="-4.5" width="12" height="9" rx="2.5" />
                <animateMotion dur="3.2s" begin={`${i * 0.6}s`} repeatCount="indefinite">
                  <mpath href={`#yamato-${c.name}`} />
                </animateMotion>
              </g>
            ))}
            {dest.map((h, i) => (
              <g key={`plane-${h.name}`} className="hubs-plane">
                <circle r="7" />
                <animateMotion dur="5s" begin={`${i * 1.6}s`} repeatCount="indefinite" rotate="auto">
                  <mpath href={`#route-${h.name}`} />
                </animateMotion>
              </g>
            ))}
            {JP_CITIES.map((c) => (
              <g key={c.name} className="hubs-city" transform={`translate(${c.x} ${c.y})`}>
                <circle r="6" />
                <text x="-14" y="6" textAnchor="end">{c.name}</text>
              </g>
            ))}
            {HUBS.map((h) => (
              <g key={h.name} className={`hubs-node ${h.side}`} transform={`translate(${h.x} ${h.y})`}>
                <circle className="pulse" r="18" />
                <circle className="dot" r="9" />
                <text y={h.side === 'jp' ? 42 : -22} textAnchor="middle">{h.name}</text>
              </g>
            ))}
          </svg>
          <div className="hubs-badges">
            <span><b><Warehouse size={12} aria-hidden="true" /></b> {t('Gudang Osaka', 'Osaka warehouse', '大阪倉庫')}</span>
            <span><b>ID</b> {t('2 hub penerusan', '2 delivery hubs', '2つの配送拠点')}</span>
            <span><b><Plane size={12} aria-hidden="true" /></b> {t('Handcarry 20+ flight / tahun', 'Handcarry, 20+ flights / year', 'ハンドキャリー 年間20便以上')}</span>
            <span><b className="road"><Truck size={12} aria-hidden="true" /></b> {t('Yamato ke seluruh Jepang', 'Yamato across Japan', 'ヤマトで日本全国へ')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hubs;
