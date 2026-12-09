import Link from "next/link";
import PageHead from "@/components/PageHead";
import Img from "@/components/Img";
import Tabs from "@/components/Tabs";
import Accordion from "@/components/Accordion";
import Closing from "@/components/Closing";
import { RETREAT, DAY } from "@/data/content";
import faq from "@/data/faq.json";

export const metadata = {
  title: "Surf & Yoga Retreat",
  description: "A week of surf and yoga in Balangan: 7 nights, 6 surf lessons with Dawn Patrol, 6 yoga classes, breakfasts, lunches and a Balinese massage. Monday to Monday, up to 10 guests.",
};

const norm = (s) => s.toLowerCase().replace(/[’'?]/g, "").replace(/\s+/g, " ").trim();

export default function RetreatPage() {
  const { head, included, surf, yoga, faqPick, closing } = RETREAT;
  const all = faq.find((t) => t.id === "surf-yoga-retreat").items;
  const picked = faqPick.map((q) => all.find((it) => norm(it.q) === norm(q))).filter(Boolean);
  const tabs = included.tabs.map((t) => ({
    id: t.id, label: t.label, sub: `${t.items.length} included`,
    content: (
      <div className="incl__panel">
        <div className="frame incl__img"><Img src={t.img} alt={t.alt} sizes="(min-width: 900px) 40vw, 100vw" /></div>
        <ul className="ticks incl__list">{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
    ),
  }));
  return (
    <div className="page">
      <PageHead variant="facts" img="hero-pool" alt="Totem's pool and garden under the curved bamboo roof of the shala" title={head.title} text={head.text} cta={{ href: "/book?stay=retreat", label: "Book your week" }} facts={[{ big: "7", small: "nights, Monday to Monday" }, { big: "6", small: "surf lessons of 2 hours" }, { big: "6", small: "yoga classes of 1h15" }]} />

      <section className="incl wrap">
        <Tabs
          tabs={tabs} label="What's included" vertical className="incl__tabs"
          head={<div className="incl__intro" data-reveal><h2>{included.title}</h2><p className="lead muted">{included.text}</p></div>}
        />
      </section>

      <section className="field field--blush detail">
        <div className="wrap detail__grid">
          <aside className="detail__pin">
            <div className="detail__panel" data-reveal>
              <h2>Spend a day with us</h2>
              <p className="lead">Surf, yoga and delicious food, every day from Monday to Monday.</p>
              <p className="small muted">The schedule is subject to change depending on surf conditions, and yoga sessions may be swapped.</p>
              <div className="frame fill detail__img-pin"><Img src="shala-stretch" alt="Two guests stretching at the shala's arched door" sizes="(min-width: 900px) 30vw, 100vw" /></div>
              <Link href="/book?stay=retreat" prefetch={false} className="btn btn--primary">Book your week</Link>
            </div>
          </aside>
          <ol className="detail__rows">
            {DAY.map((d) => (
              <li key={d.id} className="detail__row" data-reveal>
                <div className="frame detail__img zoom"><Img src={d.img} alt={d.alt} sizes="(min-width: 900px) 22vw, 90vw" /></div>
                <div>
                  <p className="detail__time">{d.start} to {d.end}</p>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surf">
        <div className="surf__media" data-unmask><Img src="hero-beach" alt="Balangan Beach from above, with lines of surf" sizes="100vw" /></div>
        <div className="wrap surf__wrap">
          <div className="surf__card field--tide on-dark" data-reveal>
            <h2>{surf.title}</h2>
            <p>{surf.text}</p>
            <ul className="chips surf__chips">{surf.facts.map((f) => <li key={f} className="chip">{f}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="yoga wrap">
        <div className="yoga__copy" data-reveal>
          <h2>{yoga.title}</h2>
          {yoga.paras.map((p, i) => <p key={i} className={i === 0 ? "lead" : undefined}>{p}</p>)}
          <ul className="chips yoga__chips"><li className="chip">Hatha</li><li className="chip">Vinyasa</li><li className="chip">Yin</li><li className="chip">Meditation & pranayama</li></ul>
        </div>
        <div className="yoga__visual" data-unmask>
          <div className="arch-wrap yoga__arch"><div className="frame arch"><Img src="shala-mat" alt="A guest holding a yoga mat in the shala" sizes="(min-width: 900px) 28vw, 80vw" /></div></div>
          <div className="frame yoga__small"><Img src="mat-roll" alt="Rolling out a yoga mat on the shala's wooden floor" sizes="(min-width: 900px) 20vw, 60vw" /></div>
        </div>
      </section>

      <section className="field field--blush know">
        <div className="wrap know__grid">
          <aside className="know__pin">
            <div className="know__panel">
              <h2>Good to know</h2>
              <div className="frame fill know__img"><Img src="dining-pool" alt="The dining table looking out to the pool" sizes="(min-width: 900px) 34vw, 100vw" /></div>
              <Link href="/faq" prefetch={false} className="btn btn--outline">All questions</Link>
            </div>
          </aside>
          <Accordion items={picked} firstOpen />
        </div>
      </section>

      <Closing img="drone" alt="Totem from above: the roofs and the garden canopy" title={closing.title} text={closing.text} cta={{ href: "/book?stay=retreat", label: "Book your week" }} side="right" />
    </div>
  );
}
