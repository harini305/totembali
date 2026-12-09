import Link from "next/link";
import PageHead from "@/components/PageHead";
import Img from "@/components/Img";
import RoomViewer from "@/components/RoomViewer";
import StickySpaces from "@/components/StickySpaces";
import Closing from "@/components/Closing";
import { HOUSE } from "@/data/content";

export const metadata = {
  title: "The House: Rooms, Shala & Balangan",
  description: "Five twin and double rooms with private bathrooms, a bamboo yoga shala, pool and tropical garden, 6 minutes from Balangan Beach. Room only stays from 2 nights.",
};

export default function HousePage() {
  const { head, rooms, spaces, balangan, closing } = HOUSE;
  return (
    <div className="page">
      <PageHead variant="chips" img="drone" alt="Totem from above: the roofs and the garden canopy" title={head.title} text={head.text} cta={{ href: "/book?stay=room", label: "Book a room" }} chips={["5 twin or double rooms", "Yoga shala for 11", "Pool & tropical garden", "6 minutes to Balangan Beach"]} />

      <section className="rooms wrap" id="rooms">
        <div data-unmask><RoomViewer photos={rooms.photos} /></div>
        <div className="rooms__copy" data-reveal>
          <h2>{rooms.title}</h2>
          <ul className="ticks rooms__list">{rooms.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
          <div className="rooms__only">
            <h3>{rooms.roomOnly.title}</h3>
            <p>{rooms.roomOnly.text}</p>
            <Link href="/book?stay=room" prefetch={false} className="btn btn--primary">Book a room</Link>
          </div>
        </div>
      </section>

      <section className="field field--bark on-dark spaces-sec" id="spaces">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2>The spaces you share</h2>
            <p>The pool under the mango trees, the bamboo shala, the terrace and the kitchen table.</p>
          </div>
          <StickySpaces items={spaces} />
        </div>
      </section>

      <section className="bal wrap" id="balangan">
        <div className="bal__copy" data-reveal>
          <h2>{balangan.title}</h2>
          <p className="lead">{balangan.text}</p>
          <p>{balangan.surf}</p>
        </div>
        <ul className="bal__photos" data-reveal-group>
          {balangan.photos.map((p) => <li key={p.src} className="frame zoom"><Img src={p.src} alt={p.alt} sizes="(min-width: 900px) 20vw, 33vw" /></li>)}
        </ul>
        <div className="bal__dist" data-reveal>
          <h3>By motorbike from Totem</h3>
          <ul>
            {balangan.distances.map((d) => (
              <li key={d.place}><span>{d.place}</span><span className="bal__min"><strong>{d.min}</strong> min</span></li>
            ))}
          </ul>
        </div>
      </section>

      <Closing img="lounge-bench" alt="The outdoor lounge bench under arched windows" title={closing.title} text={closing.text} cta={{ href: "/book?stay=room", label: "Book a room" }} side="right" pos="40% 50%" />
    </div>
  );
}
