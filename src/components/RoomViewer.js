"use client";
import { useState } from "react";
import Img from "./Img";

/** One large room photo + equal thumbnails; picking a thumbnail crossfades the large photo (opacity, 300ms). */
export default function RoomViewer({ photos }) {
  const [i, setI] = useState(0);
  return (
    <div className="viewer">
      <div className="viewer__main frame">
        {photos.map((p, k) => (
          <div key={p.src} className={`viewer__img${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
            <Img src={p.src} alt={p.alt} sizes="(min-width: 900px) 56vw, 100vw" priority={k === 0} />
          </div>
        ))}
      </div>
      <ul className="viewer__thumbs" aria-label="Room photos">
        {photos.map((p, k) => (
          <li key={p.src}>
            <button type="button" className="frame zoom" aria-pressed={k === i} aria-label={`Show photo: ${p.alt}`} onClick={() => setI(k)}>
              <Img src={p.src} alt="" sizes="160px" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
