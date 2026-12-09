import Link from "next/link";
import Img from "./Img";

/**
 * Inner-page heading: compact and text-only (no image banners), but each page has its own composition:
 *  "facts"  – dark band, title left, three real facts at right (retreat)
 *  "chips"  – centred title with fact chips (the house)
 *  "figure" – one large real figure beside the title (private hire)
 *  "quote"  – terracotta band, title left, founder's words at right (about)
 */
export default function PageHead({ title, text, cta, variant = "facts", facts = [], chips = [], figure, quote, img, alt, pos = "50% 50%" }) {
  const btn = cta && (
    <Link href={cta.href} prefetch={false} className={`btn ${"btn--primary"}`}>{cta.label}</Link>
  );
  const media = img && (
    <div className={`ph__media frame fill${variant === "chips" ? " arch" : ""}`} data-unmask>
      <Img src={img} alt={alt} sizes="(min-width: 900px) 42vw, 100vw" priority style={{ objectPosition: pos }} />
      {variant === "figure" && figure && <p className="ph__figure"><strong>{figure.big}</strong><span>{figure.small}</span></p>}
    </div>
  );
  return (
    <section className={`ph ph--${variant}${img ? " ph--media" : ""}`}>
      <div className="wrap ph__grid">
        {variant === "chips" && media}
        <div className="ph__main" data-reveal>
          <h1>{title}</h1>
          {text && <p className="lead">{text}</p>}
          {variant === "chips" && <ul className="chips ph__chips">{chips.map((c) => <li key={c} className="chip">{c}</li>)}</ul>}
          {variant === "facts" && (
            <ul className="ph__facts">
              {facts.map((f) => <li key={f.small}><strong>{f.big}</strong><span>{f.small}</span></li>)}
            </ul>
          )}
          {variant === "quote" && quote && (
            <blockquote className="ph__quote"><p>{quote.text}</p><cite>{quote.by}</cite></blockquote>
          )}
          {btn}
        </div>
        {variant !== "chips" && media}
      </div>
    </section>
  );
}
