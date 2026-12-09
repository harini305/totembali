"use client";
import { useEffect, useId, useRef, useState } from "react";

/**
 * Accessible tabs (roving focus, arrow keys, Home/End). The panel fades + rises 8px over 200ms (CSS).
 * tabs: [{ id, label, sub?, content }]. `initial` may be set from the URL by the parent.
 */
export default function Tabs({ tabs, initial, className = "", label, onChange, vertical = false, head = null }) {
  const [active, setActive] = useState(initial || tabs[0].id);
  const [viaKey, setViaKey] = useState(false);
  const uid = useId();
  const listRef = useRef(null);
  useEffect(() => { if (initial) setActive(initial); }, [initial]);
  const select = (id, focus) => {
    setViaKey(!!focus); // keyboard-initiated switches change instantly (no animation)
    setActive(id);
    onChange?.(id);
    if (focus) listRef.current?.querySelector(`[data-tab="${id}"]`)?.focus();
  };
  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.id === active);
    const keys = vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
    if (e.key === keys[1] || (!vertical && e.key === "ArrowDown")) { e.preventDefault(); select(tabs[(i + 1) % tabs.length].id, true); }
    if (e.key === keys[0] || (!vertical && e.key === "ArrowUp")) { e.preventDefault(); select(tabs[(i - 1 + tabs.length) % tabs.length].id, true); }
    if (e.key === "Home") { e.preventDefault(); select(tabs[0].id, true); }
    if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1].id, true); }
  };
  return (
    <div className={`tabs ${vertical ? "tabs--vertical" : ""} ${viaKey ? "tabs--instant" : ""} ${className}`}>
      <div className="tabs__side">
      {head}
      <div className="tabs__list" role="tablist" aria-label={label} aria-orientation={vertical ? "vertical" : "horizontal"} ref={listRef} onKeyDown={onKey}>
        {tabs.map((t) => (
          <button
            key={t.id} type="button" role="tab" data-tab={t.id}
            id={`${uid}-tab-${t.id}`} aria-controls={`${uid}-panel-${t.id}`}
            aria-selected={active === t.id} tabIndex={active === t.id ? 0 : -1}
            className="tabs__tab" onClick={() => select(t.id)}
          >
            <span className="tabs__label">{t.label}</span>
            {t.sub && <span className="tabs__sub">{t.sub}</span>}
          </button>
        ))}
      </div>
      </div>
      {tabs.map((t) => (
        <div
          key={t.id} role="tabpanel" id={`${uid}-panel-${t.id}`} aria-labelledby={`${uid}-tab-${t.id}`}
          hidden={active !== t.id} className="tabs__panel" tabIndex={0}
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
