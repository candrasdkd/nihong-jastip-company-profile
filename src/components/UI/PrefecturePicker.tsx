"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, MapPin, Search } from 'lucide-react';

import { Language } from '../../types';
import { YAMATO_REGIONS } from '../../data/yamato';
import { findYamatoDestination } from '../../utils/yamato';

interface Props {
  lang: Language;
  value: string;
  onChange: (prefectureKey: string) => void;
  labelledBy?: string;
}

/** Pemilih prefektur tujuan: tombol + panel berisi pencarian dan daftar per wilayah Yamato. */
const PrefecturePicker: React.FC<Props> = ({ lang, value, onChange, labelledBy }) => {
  const t = (id: string, en: string, jp: string) => (lang === 'id' ? id : lang === 'en' ? en : jp);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const name = (x: { en: string; jp: string }) => (lang === 'jp' ? x.jp : x.en);
  const current = findYamatoDestination(value);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return YAMATO_REGIONS;
    const hit = (x: { en: string; jp: string }) => x.en.toLowerCase().includes(q) || x.jp.includes(q);
    return YAMATO_REGIONS
      .map((r) => ({ ...r, prefectures: hit(r) ? r.prefectures : r.prefectures.filter(hit) }))
      .filter((r) => r.prefectures.length > 0);
  }, [query]);

  const close = (refocus = false) => {
    setOpen(false);
    setQuery('');
    if (refocus) trigger.current?.focus();
  };

  // Tutup saat klik di luar atau tekan Esc.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(true); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    // Fokus ke pencarian hanya di perangkat ber-mouse, supaya keyboard HP tidak langsung menutupi daftar.
    if (window.matchMedia?.('(hover: hover)').matches) search.current?.focus();
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (key: string) => { onChange(key); close(true); };

  return (
    <div className={`pref-picker ${open ? 'open' : ''}`} ref={root}>
      <button
        type="button"
        ref={trigger}
        className="pref-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={panelId}
        aria-labelledby={labelledBy}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <MapPin size={18} aria-hidden="true" />
        <span className="pref-current">
          <b>{current ? name(current.prefecture) : value}</b>
          {current && <small>{name(current.region)}</small>}
        </span>
        <ChevronDown className="pref-chevron" size={18} aria-hidden="true" />
      </button>

      {open && (
        <div className="pref-panel" id={panelId}>
          <div className="pref-search">
            <Search size={16} aria-hidden="true" />
            <input
              ref={search}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                const first = groups[0]?.prefectures[0];
                if (e.key === 'Enter' && first) { e.preventDefault(); pick(first.key); }
              }}
              placeholder={t('Cari prefektur atau wilayah…', 'Search prefecture or region…', '都道府県・エリアを検索…')}
              aria-label={t('Cari prefektur', 'Search prefecture', '都道府県を検索')}
            />
          </div>
          <div className="pref-list" role="listbox" aria-labelledby={labelledBy}>
            {groups.map((r) => (
              <div key={r.key} className="pref-group" role="group" aria-label={name(r)}>
                <span className="pref-group-label">{name(r)}</span>
                <div className="pref-options">
                  {r.prefectures.map((x) => (
                    <button
                      key={x.key}
                      type="button"
                      role="option"
                      aria-selected={x.key === value}
                      className={x.key === value ? 'on' : ''}
                      onClick={() => pick(x.key)}
                    >
                      {x.key === value && <Check size={14} aria-hidden="true" />}
                      {name(x)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {groups.length === 0 && (
              <p className="pref-empty">{t('Prefektur tidak ditemukan.', 'No prefecture found.', '該当する都道府県がありません。')}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PrefecturePicker;
