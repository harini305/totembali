"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [overHero, setOverHero] = useState(pathname === "/");
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => { setOpen(false); }, [pathname]);

  // lock scroll + Escape + focus trap while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) panelRef.current?.querySelector("a")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape" && open) { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === "Tab" && open && panelRef.current) {
        const f = [toggleRef.current, ...panelRef.current.querySelectorAll("a")];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [open]);

  // transparent over the home hero; hidden once the closing section (+ footer) fills the screen
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.querySelector("[data-hero]");
      const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 84;
      setOverHero(!!hero && hero.getBoundingClientRect().bottom > hh + 1);
      const fit = document.querySelector(".fit-footer");
      setHidden(!!fit && fit.getBoundingClientRect().top <= 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  const isActive = (href) => pathname === href || pathname.startsWith(href + "/");
  const cls = ["site-header", overHero && !open ? "is-clear" : "", hidden && !open ? "is-hidden" : "", open ? "is-open" : ""].filter(Boolean).join(" ");

  return (
    <header className={cls}>
      <div className="site-header__bar wrap">
        <Link href="/" prefetch={false} className="site-header__logo" aria-label="Totem Bali, home">
          <img src="/logos/totem-white.webp" width="761" height="193" alt="Totem, surf & yoga spirit" />
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false} aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/book" prefetch={false} className="btn btn--blush site-header__cta">Book now</Link>
        <button ref={toggleRef} type="button" className="site-header__toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
          <span className="site-header__lines" aria-hidden="true" />
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <div id="mobile-menu" ref={panelRef} className="mobile-menu" hidden={!open}>
        <ul>
          {NAV.map((item) => (
            <li key={item.href}><Link href={item.href} prefetch={false} onClick={() => setOpen(false)}>{item.label}</Link></li>
          ))}
        </ul>
        <Link href="/book" prefetch={false} className="btn btn--blush" onClick={() => setOpen(false)}>Book now</Link>
      </div>
    </header>
  );
}
