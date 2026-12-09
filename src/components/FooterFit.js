"use client";
import { useEffect } from "react";

/** Publishes the real footer height as --footer-h so the closing section + footer fill one screen. */
export default function FooterFit() {
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${Math.round(footer.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}
