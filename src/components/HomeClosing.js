"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Img from "./Img";

const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const short = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/** Home closing (fits with the footer): sunset through an arched window + the next three arrival Mondays. */
export default function HomeClosing({ title, text }) {
  const [mondays, setMondays] = useState([]);
  useEffect(() => {
    const t = addDays(new Date(), 1);
    const first = addDays(t, (8 - t.getDay()) % 7);
    setMondays([0, 1, 2, 3, 4, 5].map((i) => addDays(first, i * 7)));
  }, []);
  return (
    <section className="hclose fit-footer">
      <div className="wrap hclose__grid fit-fill">
        <div className="hclose__text" data-reveal>
          <div className="hclose__top">
            <h2>{title}</h2>
            <p className="lead">{text}</p>
          </div>
          <blockquote className="hclose__quote">
            <p>“We absolutely loved our stay and will definitely be back. This place was a true gem!”</p>
            <cite>Katia Maria Macedo Parreira, Google review</cite>
          </blockquote>
          <div className="hclose__bottom">
          <p className="hclose__weeks-label">Next arrival Mondays</p>
          <ul className="hclose__weeks">
            {mondays.map((m) => (
              <li key={iso(m)}>
                <Link href={`/book?stay=retreat&week=${iso(m)}`} prefetch={false} className="hclose__week">
                  <strong>{short(m)}</strong>
                  <span>to {short(addDays(m, 7))}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="small hclose__incl">Every week: 7 nights, 6 surf lessons, 6 yoga classes, breakfasts, lunches and a Balinese massage.</p>
          <Link href="/book" prefetch={false} className="btn btn--blush">Book your week</Link>
          </div>
        </div>
        <div className="hclose__visual" data-reveal-group>
          <div className="frame fill hclose__arch zoom"><Img src="sunset-cliffs" alt="Pink and orange sunset over the sea from the Balangan cliffs" sizes="(min-width: 900px) 34vw, 70vw" /></div>
          <div className="hclose__side">
            <div className="frame fill zoom"><Img src="cliff-bay" alt="The Balangan cliffs and bay" sizes="(min-width: 900px) 14vw, 30vw" /></div>
            <div className="frame fill zoom"><Img src="aka-surf" alt="Surf coach Aka paddling out" sizes="(min-width: 900px) 14vw, 30vw" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
