import Link from "next/link";
import PageHead from "@/components/PageHead";
import Img from "@/components/Img";
import Tabs from "@/components/Tabs";
import Closing from "@/components/Closing";
import { HIRE } from "@/data/content";

export const metadata = {
  title: "Private Hire for Group Retreats",
  description: "Hire the whole Totem house in Balangan for your group of up to 10: 5 rooms, a bamboo yoga shala with full equipment, pool, kitchen and staff. Catering IDR 100 000 per person per meal.",
};

export default function HirePage() {
  const { head, included, catering, closing } = HIRE;
  const menuTabs = [
    {
      id: "breakfast", label: "Breakfast",
      content: (
        <div className="menu">
          <h3>Every breakfast</h3>
          <ul className="ticks">{catering.breakfast.always.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3>Then one of</h3>
          <ul className="ticks">{catering.breakfast.choiceA.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3>And one of</h3>
          <ul className="ticks">{catering.breakfast.choiceB.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ),
    },
    {
      id: "lunch", label: "Lunch",
      content: (
        <div className="menu">
          <ul className="menu__dishes">
            {catering.lunch.map((d) => (
              <li key={d.name}><strong>{d.name}</strong><span>{d.text}</span>{d.veg && <span className="muted">Vegetarian: {d.veg}</span>}</li>
            ))}
          </ul>
          <p className="small">{catering.desserts}</p>
        </div>
      ),
    },
  ];
  return (
    <div className="page">
      <PageHead variant="figure" img="shala-headstand" alt="A guest in a headstand in the bamboo yoga shala" title={head.title} text={head.text} cta={{ href: "/book?stay=private", label: "Send an enquiry" }} figure={{ big: "10", small: "participants at most, the whole house is yours" }} />

      <section className="hire wrap">
        <div className="hire__pin">
          <ul className="hire__mosaic" data-reveal-group>
            {included.photos.map((p) => <li key={p.src} className="frame fill zoom"><Img src={p.src} alt={p.alt} sizes="(min-width: 900px) 22vw, 50vw" /></li>)}
          </ul>
        </div>
        <div className="hire__copy" data-reveal>
          <h2>{included.title}</h2>
          <ul className="ticks hire__list">{included.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <Link href="/book?stay=private" prefetch={false} className="btn btn--primary">Send an enquiry</Link>
        </div>
      </section>

      <section className="field field--blush cater">
        <div className="wrap cater__grid">
          <div className="cater__copy" data-reveal>
            <h2>{catering.title}</h2>
            <p className="lead">{catering.text}</p>
            <p className="cater__price">{catering.price}</p>
            <p className="cater__per">{catering.priceNote}</p>
            <ul className="cater__food" data-reveal-group>
              <li className="frame"><Img src="food-pancakes" alt="Pancakes with strawberries" sizes="160px" /></li>
              <li className="frame"><Img src="food-bruschetta" alt="Bruschetta with salad and green juice" sizes="160px" /></li>
              <li className="frame"><Img src="food-wrap" alt="A wrap with pasta salad" sizes="160px" /></li>
            </ul>
            <a className="text-link" href="/downloads/food-menu-totem.pdf" download>Download the sample menu (PDF)</a>
          </div>
          <div className="cater__menu" data-reveal>
            <Tabs tabs={menuTabs} label="Sample menu" />
            <p className="small muted cater__note">{catering.note}</p>
          </div>
        </div>
      </section>

      <Closing img="hero-pool" alt="The pool and garden under the curved bamboo roof" title={closing.title} text={closing.text} cta={{ href: "/book?stay=private", label: "Send an enquiry" }} side="right" />
    </div>
  );
}
