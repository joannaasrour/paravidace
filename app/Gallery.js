'use client';

import { useEffect, useRef, useState } from 'react';

/* photo grid; tapping a photo opens it full screen (swipe or arrows to move) */
export default function Gallery({ images, alt = 'Photo', className = 'gallery-grid' }) {
  const [i, setI] = useState(-1);
  const n = images.length;
  const x0 = useRef(null);
  const open = i >= 0;
  const go = (d) => setI((k) => (k + d + n) % n);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const key = (e) => { if (e.key === 'Escape') setI(-1); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className={className}>
        {images.map((src, k) => (
          <button key={src} type="button" className="ph ph-open" onClick={() => setI(k)} aria-label={`Open ${alt}, photo ${k + 1}`}>
            <img src={src} alt={`${alt}, photo ${k + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {open && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={alt}
          onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (x0.current == null) return; const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0.current = null; }}
          onClick={(e) => { if (e.target === e.currentTarget) setI(-1); }}>
          <img src={images[i]} alt={`${alt}, photo ${i + 1}`} />
          <div className="lb-bar">
            <span>{i + 1} / {n}</span>
            <div>
              {n > 1 && <button type="button" onClick={() => go(-1)} aria-label="Previous photo">←</button>}
              {n > 1 && <button type="button" onClick={() => go(1)} aria-label="Next photo">→</button>}
              <button type="button" onClick={() => setI(-1)} aria-label="Close">✕</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
