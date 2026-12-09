"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/data/site";
import { IconWhatsApp } from "./Icons";

/** Icon-only WhatsApp button. Hidden over the home hero and once the closing section/footer arrive. */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.querySelector("[data-hero]");
      const fit = document.querySelector(".fit-footer");
      const vh = window.innerHeight;
      const pastHero = !hero || hero.getBoundingClientRect().bottom < vh * 0.4;
      const atEnd = fit ? fit.getBoundingClientRect().top < vh * 0.6 : false;
      setShow(pastHero && !atEnd);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);
  return (
    <a
      className={`wa-float${show ? " is-shown" : ""}`}
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Totem on WhatsApp"
      tabIndex={show ? 0 : -1}
      aria-hidden={show ? undefined : true}
    >
      <IconWhatsApp />
    </a>
  );
}
