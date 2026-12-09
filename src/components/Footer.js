import Link from "next/link";
import { CONTACT, NAV } from "@/data/site";
import { IconFacebook, IconInstagram, IconTripadvisor } from "./Icons";

export default function Footer() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="wrap site-footer__row">
        <Link href="/" prefetch={false} className="site-footer__logo" aria-label="Totem Bali, home">
          <img src="/logos/totem-white.webp" width="761" height="193" alt="Totem, surf & yoga spirit" loading="lazy" />
        </Link>
        <nav aria-label="Footer" className="site-footer__nav">
          <ul>
            {NAV.map((n) => <li key={n.href}><Link href={n.href} prefetch={false}>{n.label}</Link></li>)}
            <li><Link href="/book" prefetch={false}>Book</Link></li>
          </ul>
        </nav>
        <div className="site-footer__contact">
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.whatsappHref} target="_blank" rel="noopener">{CONTACT.whatsapp}</a>
        </div>
        <ul className="site-footer__social" aria-label="Social media">
          <li><a href={CONTACT.instagram} target="_blank" rel="noopener" aria-label="Totem on Instagram"><IconInstagram /></a></li>
          <li><a href={CONTACT.facebook} target="_blank" rel="noopener" aria-label="Totem on Facebook"><IconFacebook /></a></li>
          <li><a href={CONTACT.tripadvisor} target="_blank" rel="noopener" aria-label="Totem on Tripadvisor"><IconTripadvisor /></a></li>
        </ul>
      </div>
      <div className="site-footer__base-band">
        <div className="wrap site-footer__base">
          <span>© 2026 Totem Bali, Balangan</span>
          <Link href="/legal" prefetch={false}>Terms, legal notice & cookies</Link>
        </div>
      </div>
    </footer>
  );
}
