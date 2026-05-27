'use client';
import { useEffect, useState } from 'react';

type Item = { src: string; alt: string; size: 'lg' | 'md' | 'md2' | 'sm' | 'sm2' | 'sm3' };

const ITEMS: Item[] = [
  { src: '/images/parkirisce-02.webp', alt: 'Pogled iz zraka z Alpami v ozadju', size: 'lg' },
  { src: '/images/parkirisce-03.webp', alt: 'Tloris parkirišča s sosesko', size: 'md' },
  { src: '/images/parkirisce-01.webp', alt: 'Pogled na vhod in sosesko', size: 'md2' },
  { src: '/images/parkirisce-19.webp', alt: 'Vhod z zapornico', size: 'sm' },
  { src: '/images/parkirisce-10.webp', alt: 'Električni priključki ob steni', size: 'sm2' },
  { src: '/images/parkirisce-13.webp', alt: 'Videonadzorna kamera', size: 'sm3' },
];

export default function GalleryGrid() {
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null);
  const zoomed = zoomedIndex !== null ? ITEMS[zoomedIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedIndex(null);
        return;
      }

      if (zoomedIndex === null) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setZoomedIndex((prev) => (prev === null ? 0 : (prev + 1) % ITEMS.length));
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setZoomedIndex((prev) => (prev === null ? ITEMS.length - 1 : (prev - 1 + ITEMS.length) % ITEMS.length));
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [zoomedIndex]);

  return (
    <>
      <div className="gallery__grid">
        {ITEMS.map((item, index) => (
          <button
            key={item.src}
            className={'gallery__item gallery__item--' + item.size}
            onClick={() => setZoomedIndex(index)}
            aria-label={'Povečaj: ' + item.alt}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <div
        className={'lightbox' + (zoomed ? ' is-open' : '')}
        role="dialog"
        aria-modal="true"
        onClick={(e) => { if (e.target === e.currentTarget) setZoomedIndex(null); }}
      >
        <button className="lightbox__close" aria-label="Zapri" onClick={() => setZoomedIndex(null)}>×</button>
        {zoomed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={zoomed.src} alt={zoomed.alt} />
        )}
      </div>
    </>
  );
}
