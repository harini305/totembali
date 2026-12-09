"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Img from "./Img";
import { IconClose, IconChevron } from "./Icons";

/** Equal tiles + lightbox (dialog, Esc/arrow keys, swipe). Opens with a 200ms fade + 0.97 scale. */
export default function Gallery({ photos }) {
  const [open, setOpen] = useState(-1);
  const dlg = useRef(null);
  const startX = useRef(0);
  const go = useCallback((d) => setOpen((i) => (i + d + photos.length) % photos.length), [photos.length]);
  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    if (open >= 0 && !el.open) el.showModal();
    if (open < 0 && el.open) el.close();
  }, [open]);
  useEffect(() => {
    const onKey = (e) => { if (open < 0) return; if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);
  return (
    <>
      <ul className="gallery" data-reveal-group>
        {photos.map((p, i) => (
          <li key={p.src}>
            <button type="button" className="gallery__tile frame zoom" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}>
              <Img src={p.src} alt={p.alt} sizes="(min-width: 900px) 30vw, 50vw" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dlg} className="lightbox" aria-label="Photo viewer" onClose={() => setOpen(-1)}
        onClick={(e) => { if (e.target === dlg.current) setOpen(-1); }}
        onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - startX.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}
      >
        {open >= 0 && (
          <figure className="lightbox__fig">
            <Img src={photos[open].src} alt={photos[open].alt} sizes="90vw" />
            <figcaption>{photos[open].alt} <span className="muted">({open + 1} of {photos.length})</span></figcaption>
          </figure>
        )}
        <button type="button" className="lightbox__btn lightbox__close" onClick={() => setOpen(-1)} aria-label="Close"><IconClose /></button>
        <button type="button" className="lightbox__btn lightbox__prev" onClick={() => go(-1)} aria-label="Previous photo"><IconChevron /></button>
        <button type="button" className="lightbox__btn lightbox__next" onClick={() => go(1)} aria-label="Next photo"><IconChevron /></button>
      </dialog>
    </>
  );
}
