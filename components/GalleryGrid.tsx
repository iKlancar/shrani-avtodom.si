'use client';
import { useEffect, useState } from 'react';

type Item = { src: string; alt: string; size: 'lg' | 'md' | 'md2' | 'sm' | 'sm2' | 'sm3' };

const ITEMS: Item[] = [
  { src: '/images/parkirisce-02.jpg', alt: 'Pogled iz zraka z Alpami v ozadju', size: 'lg' },
  { src: '/images/parkirisce-03.jpg', alt: 'Tloris parkirišča s sosesko', size: 'md' },
  { src: '/images/parkirisce-01.jpg', alt: 'Pogled na vhod in sosesko', size: 'md2' },
  { src: '/images/parkirisce-19.jpg', alt: 'Vhod z zapornico', size: 'sm' },
  { src: '/images/parkirisce-10.jpg', alt: 'Električni priključki ob steni', size: 'sm2' },
  { src: '/images/parkirisce-13.jpg', alt: 'Videonadzorna kamera', size: 'sm3' },
];

export default function GalleryGrid() {
  const [zoomed, setZoomed] = useState<Item | null>(null);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setZoomed(null); };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, []);

  return (
    <>
      <div className="gallery__grid">
        {ITEMS.map((item) => (
          <button
            key={item.src}
            className={'gallery__item gallery__item--' + item.size}
            onClick={() => setZoomed(item)}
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
        onClick={(e) => { if (e.target === e.currentTarget) setZoomed(null); }}
      >
        <button className="lightbox__close" aria-label="Zapri" onClick={() => setZoomed(null)}>×</button>
        {zoomed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={zoomed.src} alt={zoomed.alt} />
        )}
      </div>
    </>
  );
}
