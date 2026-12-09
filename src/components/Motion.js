"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  // exact curves from the `animate` skill tables
  CustomEase.create("totemOut", "0.23,1,0.32,1");
  CustomEase.create("totemInOut", "0.77,0,0.175,1");
}

/**
 * Site-wide entrances (marketing surface, fire once per element group):
 *  [data-reveal]        heading/text block rises 24px + fades in
 *  [data-reveal-group]  children stagger in 70ms apart
 *  [data-unmask]        the photo inside settles from 1.05 while fading in
 * Purpose: preventing a jarring change as sections arrive. transform/opacity only.
 * Reduced motion: shown immediately. Failsafe: anything still hidden on screen after 2s is shown.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    window.__totemMotion = true;
    if (!window.location.hash) window.scrollTo(0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const show = (el) => el.classList.add("is-in");
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        if (reduce) return show(el);
        gsap.fromTo(el, { opacity: 0, y: 24 }, {
          opacity: 1, y: 0, duration: 0.6, ease: "totemOut", clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onStart: () => show(el),
        });
      });
      gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
        if (reduce) return show(group);
        gsap.fromTo(group.children, { opacity: 0, y: 24 }, {
          opacity: 1, y: 0, duration: 0.6, ease: "totemOut", stagger: 0.07, clearProps: "transform",
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
          onStart: () => show(group),
        });
      });
      gsap.utils.toArray("[data-unmask]").forEach((el) => {
        const img = el.querySelector("img");
        if (!img || reduce) return;
        gsap.fromTo(img, { scale: 1.05, opacity: 0 }, {
          scale: 1, opacity: 1, duration: 1, ease: "totemOut", clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    const failsafe = setTimeout(() => {
      document.querySelectorAll("[data-reveal]:not(.is-in), [data-reveal-group]:not(.is-in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add("is-in");
          gsap.set(el.hasAttribute("data-reveal-group") ? el.children : el, { opacity: 1, y: 0 });
        }
      });
    }, 2000);

    return () => { clearTimeout(failsafe); window.removeEventListener("load", refresh); ctx.revert(); };
  }, [pathname]);

  return null;
}
