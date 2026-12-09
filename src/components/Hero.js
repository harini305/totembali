"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Img from "./Img";

/**
 * Home hero, exactly one screen. Cinematic crossfade of the house's own photos.
 * One zoom wrapper per frame (scale 1 → 1.04 over 9s, sine.inOut), opacity-only crossfade 1.6s,
 * each photo held ~6s. Paused while the tab is hidden. Reduced motion: first photo, static.
 */
export default function Hero({ title, text, images, facts }) {
  const root = useRef(null);

  useGSAP(() => {
    const frames = gsap.utils.toArray(".hero__frame", root.current);
    const zooms = frames.map((f) => f.querySelector(".hero__zoom"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || frames.length < 2) return;
    let i = 0;
    let call;
    gsap.set(frames, { opacity: 0, zIndex: 0 });
    gsap.set(frames[0], { opacity: 1, zIndex: 1 });
    gsap.fromTo(zooms[0], { scale: 1 }, { scale: 1.04, duration: 9, ease: "sine.inOut", force3D: true });
    const next = () => {
      const cur = frames[i];
      const n = (i + 1) % frames.length;
      const nxt = frames[n];
      gsap.set(nxt, { zIndex: 2 });
      gsap.fromTo(zooms[n], { scale: 1 }, { scale: 1.04, duration: 9, ease: "sine.inOut", force3D: true });
      gsap.fromTo(nxt, { opacity: 0 }, {
        opacity: 1, duration: 1.6, ease: "sine.inOut",
        onComplete: () => { gsap.set(cur, { opacity: 0, zIndex: 0 }); gsap.set(nxt, { zIndex: 1 }); i = n; call = gsap.delayedCall(6, next); },
      });
    };
    call = gsap.delayedCall(6, next);
    const onVis = () => {
      if (document.hidden) { call?.kill(); gsap.globalTimeline.pause(); }
      else { gsap.globalTimeline.resume(); if (!call || !call.isActive()) call = gsap.delayedCall(6, next); }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => { document.removeEventListener("visibilitychange", onVis); call?.kill(); };
  }, { scope: root });

  return (
    <section className="hero" data-hero ref={root}>
      <div className="hero__frames">
        {images.map((im, k) => (
          <div className="hero__frame" key={im.src} style={k === 0 ? undefined : { opacity: 0 }}>
            <div className="hero__zoom">
              <Img src={im.src} alt={k === 0 ? im.alt : ""} sizes="100vw" priority={k === 0} />
            </div>
          </div>
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__inner wrap">
        <div className="hero__content">
          <h1 className="hero__title enter">{title}</h1>
          <p className="hero__text enter">{text}</p>
          <div className="btn-row hero__actions enter">
            <Link href="/book" prefetch={false} className="btn btn--blush">Book your week</Link>
            <Link href="/surf-yoga-retreat" prefetch={false} className="btn btn--outline-light">Explore the retreat</Link>
          </div>
        </div>
        <ul className="hero__facts enter" aria-label="Key facts">
          {facts.map((f) => (
            <li key={f.big}><strong>{f.big}</strong><span>{f.small}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
