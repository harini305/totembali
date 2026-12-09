"use client";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Img from "./Img";

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature 2: the photo is pinned (CSS sticky) while the list scrolls; the item crossing the middle
 * of the screen becomes active and crossfades the photo (opacity 300ms ease-out). Touch: inline photos.
 */
export default function StickySpaces({ items }) {
  const root = useRef(null);
  const [active, setActive] = useState(items[0].id);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      gsap.utils.toArray(".spaces__item", root.current).forEach((el) => {
        ScrollTrigger.create({
          trigger: el, start: "top 55%", end: "bottom 55%",
          onToggle: (self) => { if (self.isActive) setActive(el.dataset.id); },
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });
  return (
    <div className="spaces" ref={root}>
      <div className="spaces__stage">
        <div className="spaces__photo frame">
          {items.map((it) => (
            <div key={it.id} className={`spaces__img${it.id === active ? " is-on" : ""}`}>
              <Img src={it.img} alt={it.id === active ? it.alt : ""} sizes="(min-width: 900px) 42vw, 100vw" />
            </div>
          ))}
        </div>
      </div>
      <ol className="spaces__list">
        {items.map((it) => (
          <li key={it.id} data-id={it.id} className={`spaces__item${it.id === active ? " is-active" : ""}`}>
            <div className="spaces__inline frame"><Img src={it.img} alt={it.alt} sizes="100vw" /></div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
