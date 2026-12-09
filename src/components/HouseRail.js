"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import DragRow from "./DragRow";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned horizontal rail (desktop): the section pins under the header and vertical scrolling moves the photo row
 * sideways until the last photo is in view, then the page continues. Scrubbed, transform only.
 * Phones / reduced motion: the normal swipe/drag row.
 */
export default function HouseRail({ head, children, chips }) {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const section = root.current;
      const row = section.querySelector(".drag-row");
      const dist = () => Math.max(0, row.scrollWidth - row.clientWidth);
      section.classList.add("is-rail");
      const tween = gsap.to(row.children, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: section, pin: true, scrub: 0.6, invalidateOnRefresh: true,
          start: () => `top ${parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 84}px`,
          end: () => `+=${dist()}`,
        },
      });
      return () => { tween.scrollTrigger?.kill(); tween.kill(); gsap.set(row.children, { clearProps: "transform" }); section.classList.remove("is-rail"); };
    });
    return () => mm.revert();
  }, { scope: root });
  return (
    <section className="house-row" ref={root}>
      {head}
      <DragRow label="Photos of the house">{children}</DragRow>
      {chips}
    </section>
  );
}
