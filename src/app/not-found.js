import Link from "next/link";
import Img from "@/components/Img";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page">
      <section className="nf fit-footer field--blush">
        <div className="wrap nf__grid fit-fill">
          <div className="arch-wrap nf__visual"><div className="frame arch"><Img src="room-round-window" alt="A room at Totem with a round window" sizes="(min-width: 900px) 30vw, 70vw" priority /></div></div>
          <div className="nf__copy">
            <h1>This page doesn't exist</h1>
            <p className="lead">The link may be old. The retreat, the house and the booking page are all one click away.</p>
            <div className="btn-row">
              <Link href="/" prefetch={false} className="btn btn--primary">Go to the home page</Link>
              <Link href="/book" prefetch={false} className="btn btn--outline">Book your stay</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
