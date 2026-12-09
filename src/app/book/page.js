import Img from "@/components/Img";
import BookingSwitcher from "@/components/BookingSwitcher";
import { CONTACT } from "@/data/site";
import { IconInstagram, IconMail, IconPin, IconWhatsApp } from "@/components/Icons";

export const metadata = {
  title: "Book Your Stay",
  description: "Book a surf & yoga week or a room at Totem in Balangan, enquire about private hire, or ask us a question.",
};

export default function BookPage() {
  return (
    <div className="page">
      <section className="book wrap">
        <aside className="book__pin">
          <div className="book__panel">
            <h1>Book your stay</h1>
            <p className="lead">Pick your surf & yoga week or your room dates here, or write to us about private hire.</p>
            <ul className="contact-list">
              <li><IconPin /><span>{CONTACT.addressLines.join(", ")}</span></li>
              <li><IconMail /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><IconWhatsApp /><a href={CONTACT.whatsappHref} target="_blank" rel="noopener">{CONTACT.whatsapp}</a></li>
              <li><IconInstagram /><a href={CONTACT.instagram} target="_blank" rel="noopener">{CONTACT.instagramHandle}</a></li>
            </ul>
            <div className="frame fill book__img"><Img src="dining-pool" alt="The dining table looking out to the pool" sizes="(min-width: 900px) 30vw, 100vw" priority /></div>
          </div>
        </aside>
        <div className="book__main">
          <BookingSwitcher />
        </div>
      </section>

      <section className="find fit-footer field--blush" id="find-us">
        <div className="wrap find__grid fit-fill">
          <div className="find__copy" data-reveal>
            <h2>Find us in Balangan</h2>
            <address>{CONTACT.addressLines.map((l) => <span key={l}>{l}</span>)}</address>
            <p>6 minutes from Balangan Beach and 35 minutes from the international airport by motorbike.</p>
            <div className="frame fill find__photo"><Img src="hero-beach" alt="Balangan Beach from above" sizes="(min-width: 900px) 30vw, 100vw" /></div>
          </div>
          <div className="find__map frame">
            <iframe src={CONTACT.mapEmbed} title="Map: Totem Bali Surf & Yoga, Balangan" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </div>
  );
}
