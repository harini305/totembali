"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Img from "./Img";

const LAT = -8.8028, LON = 115.1352, TZ = 8 * 60; // Totem, Balangan (UTC+8)
const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmt = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(Math.round(min) % 60).padStart(2, "0")}`;

/** NOAA solar equations: today's sunset in Balangan, minutes after local midnight. */
function sunsetMinutes(date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const doy = Math.floor((date - start) / 864e5);
  const g = (2 * Math.PI / 365) * (doy - 1);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const lat = (LAT * Math.PI) / 180;
  const ha = Math.acos(Math.cos((90.833 * Math.PI) / 180) / (Math.cos(lat) * Math.cos(decl)) - Math.tan(lat) * Math.tan(decl)) * (180 / Math.PI);
  const utc = 720 - 4 * (LON - ha) - eq;
  return (utc + TZ + 1440) % 1440;
}

/** Works out what is happening at Totem right now, by Bali time. */
function liveState(rows) {
  const d = new Date();
  const baliDate = new Date(d.getTime() + TZ * 6e4);
  const now = (d.getUTCHours() * 60 + d.getUTCMinutes() + TZ) % 1440;
  const sunset = sunsetMinutes(baliDate);
  const timed = rows.map((r) => (r.id === "sunset" ? { ...r, s: sunset - 20, e: sunset + 15 } : { ...r, s: toMin(r.start), e: toMin(r.end) }));
  const cur = timed.find((r) => now >= r.s && now < r.e);
  const nxt = timed.find((r) => r.s > now) || timed[0];
  return { now, sunset, nowId: cur?.id || null, nextId: cur ? null : nxt.id };
}

export default function DaySlip({ rows, title, text, note, week }) {
  const [live, setLive] = useState(null);
  const [picked, setPicked] = useState(null);
  const listRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const tick = () => setLive(liveState(rows));
    tick();
    const t = setInterval(tick, 60000);
    return () => clearInterval(t);
  }, [rows]);

  const liveId = live ? live.nowId || live.nextId : null;
  const activeId = picked || liveId || rows[0].id;

  // move the highlight bar to the active row (transform only)
  useLayoutEffect(() => {
    const list = listRef.current, bar = barRef.current;
    if (!list || !bar) return;
    const place = () => {
      const row = list.querySelector(`[data-row="${activeId}"]`);
      if (!row) return;
      bar.style.height = `${row.offsetHeight}px`;
      bar.style.transform = `translateY(${row.offsetTop}px)`;
      bar.style.opacity = "1";
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeId, live]);

  const status = !live ? "" : live.nowId
    ? `It's ${fmt(live.now)} in Balangan. Now: ${rows.find((r) => r.id === live.nowId).title.toLowerCase()}.`
    : `It's ${fmt(live.now)} in Balangan. Next: ${rows.find((r) => r.id === live.nextId).title.toLowerCase()} at ${live.nextId === "sunset" ? fmt(live.sunset) : rows.find((r) => r.id === live.nextId).start}.`;

  return (
    <div className="day">
      <div className="day__photo frame" aria-hidden="true">
        {rows.map((r) => (
          <div key={r.id} className={`day__img${r.id === activeId ? " is-on" : ""}`}>
            <Img src={r.img} alt="" sizes="(min-width: 900px) 44vw, 100vw" />
          </div>
        ))}
      </div>
      <div className="day__copy">
        <div data-reveal>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <p className="day__status" aria-live="polite">{status || " "}</p>
        </div>
        <div className="slip" data-reveal>
          <img className="slip__mark" src="/logos/totem-terracotta.webp" width="761" height="193" alt="" aria-hidden="true" />
          <ul className="slip__rows" ref={listRef}>
            <li className="slip__bar" ref={barRef} aria-hidden="true" />
            {rows.map((r) => {
              const time = r.id === "sunset" ? (live ? fmt(live.sunset) : "Sunset") : r.start;
              const tag = live?.nowId === r.id ? "Now" : live?.nextId === r.id ? "Next" : null;
              return (
                <li key={r.id} data-row={r.id}>
                  <button type="button" className="slip__row" aria-pressed={r.id === activeId} onClick={() => setPicked(r.id)}>
                    <span className="slip__time">{time}</span>
                    <span className="slip__dots" aria-hidden="true" />
                    <span className="slip__what">{r.title}</span>
                    {tag && <span className="slip__tag">{tag}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="slip__total"><span>{week.label}</span><span>{week.value}</span></p>
        </div>
        <p className="small day__note">{note}</p>
      </div>
    </div>
  );
}
