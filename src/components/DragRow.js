"use client";
import { useEffect, useRef } from "react";

/** Horizontal row: native touch/trackpad scroll + mouse drag (writes scrollLeft directly, no re-renders). No arrows. */
export default function DragRow({ children, label, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false, startX = 0, startLeft = 0, moved = false;
    const onDown = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || el.closest(".is-rail")) return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
      el.classList.add("is-dragging");
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => { if (!down) return; down = false; el.classList.remove("is-dragging"); };
    const onClick = (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);
  return (
    <div ref={ref} className={`drag-row ${className}`} role="region" aria-label={label} tabIndex={0}>
      {children}
    </div>
  );
}
