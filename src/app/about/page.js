import PageHead from "@/components/PageHead";
import Img from "@/components/Img";
import Gallery from "@/components/Gallery";
import Closing from "@/components/Closing";
import { ABOUT } from "@/data/content";

export const metadata = {
  title: "About Totem and the Team",
  description: "Totem was created by Elen, who arrived in Bali alone in 2022 looking for a friendly, intimate place to practise yoga and learn to surf. Meet Pin, Aka, Sugi and Bryan.",
};

export default function AboutPage() {
  const { head, story, team, life, closing } = ABOUT;
  return (
    <div className="page">
      <PageHead variant="quote" img="hero-beach" alt="Balangan Beach from above, with lines of surf" pos="50% 60%" title={head.title} text={head.text} cta={{ href: "/book", label: "Book your stay" }} quote={{ text: "I’ve now decided to create the kind of space I would have loved to discover when I set foot on the island of the Gods.", by: "Elen, founder" }} />

      <section className="story wrap">
        <div className="story__visual" data-unmask>
          <div className="arch-wrap"><div className="frame arch story__portrait"><Img src="elen" alt="Elen, founder of Totem" sizes="(min-width: 900px) 30vw, 80vw" /></div></div>
        </div>
        <div className="story__copy" data-reveal>
          <h2>{story.title}</h2>
          {story.paras.map((p, i) => <p key={i} className={i === 0 ? "lead" : undefined}>{p}</p>)}
          <p className="story__sign">{story.sign}</p>
          <div className="frame story__inset"><Img src="balcony-talk" alt="Two guests talking on the shala balcony" sizes="(min-width: 900px) 30vw, 90vw" /></div>
        </div>
      </section>

      <section className="field field--bark on-dark team">
        <div className="wrap">
          <h2 className="team__title" data-reveal>{team.title}</h2>
          <ul className="team__grid" data-reveal-group>
            {team.people.map((p) => (
              <li key={p.name} className="person lift">
                <div className="frame arch person__img zoom"><Img src={p.img} alt={p.alt} sizes="(min-width: 900px) 22vw, 45vw" style={{ objectPosition: p.pos }} /></div>
                <h3>{p.name}</h3>
                <p>{p.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="life wrap">
        <h2 data-reveal>{life.title}</h2>
        <Gallery photos={life.photos} />
      </section>

      <Closing img="cliff-bay" alt="The Balangan cliffs and bay from above" title={closing.title} text={closing.text} cta={{ href: "/book", label: "Book your week" }} side="right" />
    </div>
  );
}
