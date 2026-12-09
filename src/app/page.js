import Link from "next/link";
import Hero from "@/components/Hero";
import Img from "@/components/Img";
import DaySlip from "@/components/DaySlip";
import HouseRail from "@/components/HouseRail";
import ReviewCards from "@/components/ReviewCards";
import HomeClosing from "@/components/HomeClosing";
import { HOME, DAY, SUNSET } from "@/data/content";
import { REVIEWS } from "@/data/reviews";

export default function Home() {
  const { hero, why, offers, day, house, reviews, closing } = HOME;
  return (
    <div className="page page--home">
      <Hero {...hero} />

      {/* Why us: arch portrait + overlapping landscape, text fills the column */}
      <section className="why wrap">
        <div className="why__copy">
          <h2 data-reveal>{why.title}</h2>
          <ul className="why__tiles" data-reveal-group>
            {why.points.map((pt) => (
              <li key={pt.title} className="why__tile">
                <h3>{pt.title}</h3>
                <p>{pt.text}</p>
              </li>
            ))}
          </ul>
          <div className="btn-row" data-reveal>
            <Link href="/surf-yoga-retreat" prefetch={false} className="btn btn--primary">Explore the retreat</Link>
            <Link href="/about" prefetch={false} className="btn btn--outline">Meet the team</Link>
          </div>
        </div>
        <div className="why__mosaic" data-reveal-group>
          <div className="frame fill arch why__m1 zoom"><Img src="yoga-triangle" alt="A guest in triangle pose in the bamboo shala" sizes="(min-width: 900px) 24vw, 60vw" /></div>
          <div className="frame fill why__m2 zoom"><Img src="shala-stretch" alt="Two guests stretching at the shala's arched door" sizes="(min-width: 900px) 18vw, 40vw" /></div>
          <div className="frame fill why__m3 zoom"><Img src="balcony-talk" alt="Two guests talking on the shala balcony" sizes="(min-width: 900px) 18vw, 40vw" /></div>
        </div>
      </section>

      {/* Three ways to stay: arch-topped image cards */}
      <section className="offers wrap" id="offers">
        <div className="head" data-reveal>
          <h2>{offers.title}</h2>
          <p>{offers.side}</p>
        </div>
        <ul className="offers__grid" data-reveal-group>
          {offers.items.map((o) => (
            <li key={o.title}>
              <Link href={o.href} prefetch={false} className="offer lift">
                <div className="frame arch offer__img zoom"><Img src={o.img} alt={o.alt} sizes="(min-width: 900px) 30vw, 90vw" /></div>
                <h3>{o.title}</h3>
                <p className="offer__fact">{o.fact}</p>
                <p className="offer__text">{o.text}</p>
                <span className="text-link offer__cta">{o.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Signature 1: a day at Totem, live by Bali time */}
      <section className="field field--bark on-dark day-sec" id="day">
        <div className="wrap">
          <DaySlip rows={[...DAY, SUNSET]} title={day.title} text={day.text} note={day.note} week={day.week} />
        </div>
      </section>

      {/* The house: full-width drag row + amenity chips */}
      <HouseRail
        head={<div className="wrap head" data-reveal><h2>{house.title}</h2><div className="head__side"><Link href="/the-house" prefetch={false} className="btn btn--outline">See the house</Link></div></div>}
        chips={<ul className="wrap chips house-row__chips" aria-label="Included in every room">{house.amenities.map((a) => <li key={a} className="chip">{a}</li>)}</ul>}
      >
        {house.images.map((im) => (
          <div key={im.src} className="house-row__tile frame zoom"><Img src={im.src} alt={im.alt} sizes="(min-width: 900px) 26vw, 72vw" /></div>
        ))}
      </HouseRail>

      {/* Reviews */}
      <section className="field field--blush reviews-sec">
        <div className="wrap head" data-reveal>
          <h2>{reviews.title}</h2>
          <p>{reviews.side}</p>
        </div>
        <ReviewCards reviews={REVIEWS} />
      </section>

      <HomeClosing {...closing} />
    </div>
  );
}
