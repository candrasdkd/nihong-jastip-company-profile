import React from 'react';

/**
 * Rapikan markdown ringan dari balasan AI menjadi teks biasa yang enak dibaca di gelembung chat:
 * tautan [teks](url) dan <url>, judul #, kutipan >, daftar poin, garis pemisah, dan `kode`.
 * Tanda **tebal** dibiarkan; dirender oleh renderText.
 */
export const tidyChatText = (text: string): string =>
  text
    .replace(/\r\n?/g, '\n')
    .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, (_m, label: string, url: string) =>
      label.trim() === url || /^https?:\/\//.test(label.trim()) ? url : `${label}: ${url}`
    )
    .replace(/<(https?:\/\/[^\s<>]+)>/g, '$1')
    .replace(/^[ \t]*#{1,6}[ \t]+/gm, '')
    .replace(/^[ \t]*>[ \t]?/gm, '')
    .replace(/^[ \t]*[-*_]{3,}[ \t]*$/gm, '')
    .replace(/^([ \t]*)[-*•][ \t]+/gm, '$1• ')
    .replace(/`([^`\n]+)`/g, '$1')
    // *miring* tunggal: buang tandanya (tebal ** dibiarkan untuk renderText)
    .replace(/(^|[^*])\*(?![*\s])([^*\n]+?)\*(?!\*)/g, (m, pre: string, inner: string) => (/\s$/.test(inner) ? m : `${pre}${inner}`))
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

/** Pecah teks pada **tebal**; tanda ** yang belum berpasangan (mis. saat animasi ketik) disembunyikan. */
const renderBold = (text: string): React.ReactNode => {
  if (!text.includes('**')) return text;
  const pieces = text.split('**');
  // Jumlah potongan genap = ada satu ** tanpa pasangan: potongan terakhir bukan teks tebal.
  const unmatched = pieces.length % 2 === 0;
  return pieces.map((piece, i) => {
    const bold = i % 2 === 1 && !(unmatched && i === pieces.length - 1);
    return bold ? <strong key={i}>{piece}</strong> : <React.Fragment key={i}>{piece}</React.Fragment>;
  });
};

// Render teks chat: URL jadi tautan yang bisa diklik, **tebal** jadi <strong>, markdown lain dirapikan.
export const renderText = (text: string) => {
  const urlRegex = /(https?:\/\/[^\s<>()[\]*]+)/g;
  const parts = tidyChatText(text).split(urlRegex);

  return parts.map((part, i) => {
    if (part.match(urlRegex)) {
      // Hilangkan tanda baca di akhir URL jika ada (seperti titik atau koma) yang terbawa oleh regex
      const trailingPunc = part.match(/[.,!?;:]+$/);
      const cleanUrl = trailingPunc ? part.slice(0, -trailingPunc[0].length) : part;
      const punctuation = trailingPunc ? trailingPunc[0] : '';

      return (
        <React.Fragment key={i}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {cleanUrl}
          </a>
          {punctuation}
        </React.Fragment>
      );
    }
    return <span key={i}>{renderBold(part)}</span>;
  });
};
