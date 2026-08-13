import type { SyntheticEvent } from 'react';

// Universal fallback so an image NEVER shows blank/broken.
// This is an inline SVG (data URI) — it needs zero network requests,
// so it always renders even if the real photo URL fails or a client's
// network blocks the image host.
export const IMAGE_FALLBACK =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230D3B2E'/%3E%3Cstop offset='100%25' stop-color='%2307241C'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23g)'/%3E%3Ccircle cx='400' cy='255' r='58' fill='none' stroke='%23C9A96E' stroke-width='3' opacity='0.85'/%3E%3Cpath d='M370 255a30 30 0 1 1 60 0a30 30 0 1 1 -60 0' fill='none' stroke='%23C9A96E' stroke-width='3' opacity='0.85'/%3E%3Ctext x='400' y='345' font-family='Georgia, serif' font-size='20' fill='%23E5CD9A' text-anchor='middle' letter-spacing='1'%3ELeaders Skin Group %26 Clinic%3C/text%3E%3C/svg%3E";

/**
 * Attach to any <img onError={handleImageError}>.
 * Swaps to the local inline placeholder and removes the handler so a
 * failing placeholder can't loop forever.
 */
export const handleImageError = (e: SyntheticEvent<HTMLImageElement, Event>) => {
  const img = e.currentTarget;
  img.onerror = null;
  img.src = IMAGE_FALLBACK;
};
