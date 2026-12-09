"use client";
import { useEffect, useRef, useState } from "react";
import DragRow from "./DragRow";
import { Star } from "./Icons";

function Card({ r, clone, onOpen }) {
  const [more, setMore] = useState(false);
  const long = r.text.length > 230;
  return (
    <article className="review" aria-hidden={clone || undefined} inert={clone || undefined}>
      <p className={`review__text${long && !more ? " is-clamped" : ""}`}>{r.text}</p>
      {long && (
        <button type="button" className="text-link review__more" aria-expanded={more} onClick={() => { setMore((v) => !v); onOpen(!more); }}>
          {more ? "Show less" : "Read more"}
        </button>
      )}
      <p className="review__by">
        <strong>{r.name}</strong>
        <span className="review__stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((n) => <Star key={n} filled={n <= r.stars} />)}
        </span>
        <span>Google review, {r.date}{r.lang ? `. Translated from ${r.lang}` : ""}</span>
      </p>
    </article>
  );
}

/**
 * Reviews rotate continuously (about 30px/s), looping seamlessly over a duplicated set.
 * Writes scrollLeft directly (no re-renders), so drag/swipe still works.
 * Pauses on hover, focus, touch/drag, an open "Read more", off-screen, hidden tab.
 * Reduced motion: no movement.
 */
export default function ReviewCards({ reviews }) {
  const wrap = useRef(null);
  const openCount = useRef(0);
  useEffect(() => {
    const host = wrap.current;
    const row = host?.querySelector(".drag-row");
    if (!row || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, last = 0, visible = false, hold = false, pos = row.scrollLeft;
    const SPEED = 30; // px per second
    const step = (t) => {
      raf = requestAnimationFrame(step);
      const dt = last ? Math.min(64, t - last) : 0; last = t;
      if (!visible || hold || openCount.current > 0 || document.hidden) { pos = row.scrollLeft; return; }
      const cards = row.children, n = cards.length / 2;
      const setW = cards[n].offsetLeft - cards[0].offsetLeft; // exact width of one set (seamless wrap)
      pos += (SPEED * dt) / 1000;
      if (pos >= setW) pos -= setW;
      row.scrollLeft = pos;
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(row);
    const on = () => { hold = true; }, off = () => { hold = false; pos = row.scrollLeft; };
    row.addEventListener("pointerenter", on); row.addEventListener("pointerleave", off);
    row.addEventListener("focusin", on); row.addEventListener("focusout", off);
    row.addEventListener("touchstart", on, { passive: true }); row.addEventListener("touchend", () => setTimeout(off, 1500), { passive: true });
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); io.disconnect(); row.removeEventListener("pointerenter", on); row.removeEventListener("pointerleave", off); row.removeEventListener("focusin", on); row.removeEventListener("focusout", off); };
  }, []);
  const onOpen = (isOpen) => { openCount.current = Math.max(0, openCount.current + (isOpen ? 1 : -1)); };
  return (
    <div ref={wrap} className="reviews-rot">
      <DragRow label="Guest reviews" className="reviews-row">
        {reviews.map((r) => <Card key={r.name} r={r} onOpen={onOpen} />)}
        {reviews.map((r) => <Card key={`${r.name}-2`} r={r} clone onOpen={onOpen} />)}
      </DragRow>
    </div>
  );
}
