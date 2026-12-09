import Tabs from "@/components/Tabs";
import Closing from "@/components/Closing";
import { AnswerBlocks } from "@/components/Accordion";
import legal from "@/data/legal.json";

export const metadata = {
  title: "Terms, Legal Notice & Cookies",
  description: "General terms and conditions of sale, legal notice and cookie policy for Totem Bali.",
};

export default function LegalPage() {
  const tabs = legal.map((d) => ({ id: d.id, label: d.title, content: <div className="legal__text"><h2>{d.title}</h2><AnswerBlocks blocks={d.blocks} headingLevel={3} /></div> }));
  return (
    <div className="page">
      <section className="legal wrap">
        <h1 className="legal__title">Terms, legal notice & cookies</h1>
        <Tabs tabs={tabs} label="Legal documents" vertical className="legal__tabs" />
      </section>
      <Closing img="room-arch-door" alt="A twin room with an arched balcony door" title="Questions about a booking?" text="Write to us before you book and we will answer by email." cta={{ href: "/book?stay=question", label: "Ask a question" }} side="right" />
    </div>
  );
}
