import Link from "next/link";
import Img from "./Img";

/** Last section of every page: full-bleed real photo + one line + one action, sized with the footer to fill the screen. */
export default function Closing({ img, alt, title, text, cta, side = "right", pos = "50% 50%" }) {
  return (
    <section className={`closing fit-footer closing--${side}`}>
      <div className="closing__media" data-unmask>
        <Img src={img} alt={alt} sizes="100vw" style={{ objectPosition: pos }} />
      </div>
      <div className="closing__body wrap">
        <div className="closing__text" data-reveal>
          <h2>{title}</h2>
          {text && <p className="lead">{text}</p>}
          <Link href={cta.href} prefetch={false} className="btn btn--blush">{cta.label}</Link>
        </div>
      </div>
    </section>
  );
}
