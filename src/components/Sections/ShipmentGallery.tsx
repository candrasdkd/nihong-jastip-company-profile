import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, Variants, useReducedMotion } from 'framer-motion';
import { X, Play, ChevronsRight, ChevronDown } from 'lucide-react';

import { Language } from '../../types';
import { shipmentGallery, orderStats, ShipmentMedia, GALLERY_PREVIEW } from '../../data/shipments';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

// Video hanya diputar saat terlihat (hemat kuota & baterai, apalagi di carousel mobile).
const InViewVideo: React.FC<{ src: string; poster: string; w: number; h: number; label: string; reduceMotion: boolean }> = ({
  src, poster, w, h, label, reduceMotion,
}) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={w}
      height={h}
      muted
      loop
      playsInline
      controls={reduceMotion}
      preload="none"
      aria-label={label}
    />
  );
};

const ShipmentGallery: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = (id: string, en: string, jp: string) => (lang === 'id' ? id : lang === 'en' ? en : jp);
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState<ShipmentMedia | null>(null);
  const [expanded, setExpanded] = useState(false);
  const hasMore = shipmentGallery.length > GALLERY_PREVIEW;
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close]);

  const stats = [
    orderStats.orders != null && { value: `${orderStats.orders}+`, label: t('pengiriman', 'shipments', '件の配送実績') },
    orderStats.flights != null && {
      value: String(orderStats.flights),
      label: t(`flight di ${orderStats.year}`, `flights in ${orderStats.year}`, `${orderStats.year}年のフライト`),
    },
  ].filter(Boolean) as { value: string; label: string }[];

  const dirLabel = (m: ShipmentMedia) => (m.dir === 'jp-id' ? 'JP → ID' : 'ID → JP');

  return (
    <section id="shipments" className="shipments">
      <div className="container">
        <motion.div
          className="section-heading split-heading"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <span className="eyebrow">{t('Bukti pengiriman', 'Proof of delivery', '配送実績')}</span>
            <h2>{t('Foto asli, langsung dari bagasi kami.', 'Real photos, straight from our luggage.', 'スタッフの手荷物から、そのままの写真。')}</h2>
          </div>
          {stats.length > 0 && (
            <div className="ro-stats">
              {stats.map((s) => (
                <div className="ro-stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.ul
          className="ship-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {shipmentGallery.map((m, i) => (
            <motion.li className={`ship-tile ${m.type}${!expanded && i >= GALLERY_PREVIEW ? ' is-extra' : ''}`} variants={itemVariants} key={m.src}>
              {m.type === 'video' ? (
                <InViewVideo src={m.src} poster={m.poster} w={m.w} h={m.h} label={m.caption[lang]} reduceMotion={!!reduceMotion} />
              ) : (
                <button type="button" className="ship-open" onClick={() => setOpen(m)} aria-label={t(`Perbesar foto: ${m.caption[lang]}`, `Enlarge photo: ${m.caption[lang]}`, `写真を拡大：${m.caption[lang]}`)}>
                  <Image src={m.src} alt={m.caption[lang]} width={m.w} height={m.h} sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </button>
              )}
              <div className="ship-caption">
                <span className={`ship-dir ${m.dir}`}>{dirLabel(m)}</span>
                <span>{m.caption[lang]}</span>
                {m.type === 'video' && <Play size={14} className="ship-video-icon" aria-hidden="true" />}
              </div>
            </motion.li>
          ))}
        </motion.ul>
        {hasMore && (
          <div className="ship-more">
            <button type="button" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
              {expanded
                ? t('Tampilkan lebih sedikit', 'Show less', '閉じる')
                : t(`Lihat semua ${shipmentGallery.length} foto & video`, `See all ${shipmentGallery.length} photos & videos`, `全${shipmentGallery.length}件を見る`)}
              <ChevronDown size={18} className={expanded ? 'up' : ''} aria-hidden="true" />
            </button>
          </div>
        )}
        <p className="ship-swipe-hint" aria-hidden="true">
          {t('Geser untuk lihat lainnya', 'Swipe to see more', 'スワイプで他の写真へ')} <ChevronsRight size={16} />
        </p>
      </div>

      {open && open.type === 'image' && (
        <div className="ship-lightbox" role="dialog" aria-modal="true" aria-label={open.caption[lang]} onClick={close}>
          <button type="button" className="ship-close" onClick={close} aria-label={t('Tutup', 'Close', '閉じる')}>
            <X size={22} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image src={open.src} alt={open.caption[lang]} width={open.w} height={open.h} sizes="90vw" />
            <figcaption>
              <span className={`ship-dir ${open.dir}`}>{dirLabel(open)}</span> {open.caption[lang]}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
};

export default ShipmentGallery;
