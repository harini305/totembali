import Link from "next/link";
import Img from "@/components/Img";
import Tabs from "@/components/Tabs";
import Accordion from "@/components/Accordion";
import Closing from "@/components/Closing";
import faq from "@/data/faq.json";

export const metadata = {
  title: "FAQ",
  description: "Answers about Totem's surf & yoga retreat, room only stays and private hire: check-in, beginners, Monday-to-Monday weeks, meals, packing and more.",
};

export default function FaqPage() {
  const tabs = faq.map((t) => ({ id: t.id, label: t.title, sub: `${t.items.length} questions`, content: <Accordion items={t.items} level={2} /> }));
  return (
    <div className="page">
      <section className="faq wrap">
        <aside className="faq__pin">
          <div className="faq__panel">
            <h1>Frequently asked questions</h1>
            <p className="lead">About the surf & yoga retreat, room only stays and private hire.</p>
            <div className="frame fill faq__img"><Img src="kitchen-dining" alt="The shared kitchen and table facing the pool" sizes="(min-width: 900px) 34vw, 100vw" priority /></div>
            <Link href="/book?stay=question" prefetch={false} className="btn btn--primary">Ask us a question</Link>
          </div>
        </aside>
        <div className="faq__body">
          <Tabs tabs={tabs} label="Choose a stay" />
        </div>
      </section>
      <Closing img="shala-stretch" alt="Two guests stretching at the shala's arched door" title="Still wondering about something?" text="Write to us and we will reply by email." cta={{ href: "/book?stay=question", label: "Ask a question" }} side="right" pos="50% 40%" />
    </div>
  );
}
