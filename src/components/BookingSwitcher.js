"use client";
import { useEffect, useState } from "react";
import Tabs from "./Tabs";
import { CLOUDBEDS, CONTACT } from "@/data/site";

const SUBJECTS = ["Surf and yoga package", "Private group retreat", "Room Only", "Other"];
const TOPIC_TO_SUBJECT = { retreat: "Surf and yoga package", private: "Private group retreat", room: "Room Only" };

function openMail(subject, lines) {
  const body = lines.filter(Boolean).join("\n");
  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromIso = (v) => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const nice = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const nextMonday = (d) => addDays(d, (8 - d.getDay()) % 7);
function cloudbedsUrl(base, checkin, checkout) {
  const u = new URL(base);
  u.searchParams.set("checkin", iso(checkin));
  u.searchParams.set("checkout", iso(checkout));
  return u.toString();
}
const PARTNER_NOTE = "Live availability, rates and secure payment are on our booking partner Cloudbeds, which opens in a new tab with your dates filled in.";

/** Retreat weeks run Monday to Monday: pick the arrival Monday, departure is +7 days. */
function RetreatPicker({ week }) {
  const [mondays, setMondays] = useState([]);
  const [start, setStart] = useState(null);
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    const first = nextMonday(addDays(new Date(), 1));
    const list = Array.from({ length: 8 }, (_, i) => addDays(first, i * 7));
    setMondays(list);
    const w = week ? fromIso(week) : null;
    setStart(w && w.getDay() === 1 && w >= list[0] ? w : list[0]);
  }, [week]);
  const onDate = (e) => {
    if (!e.target.value) return;
    const d = fromIso(e.target.value);
    const m = d.getDay() === 1 ? d : nextMonday(d);
    setMoved(d.getDay() !== 1);
    setStart(m);
  };
  const end = start ? addDays(start, 7) : null;
  return (
    <div className="picker">
      <p className="picker__intro">Weeks run Monday to Monday for up to 10 guests. Choose the Monday you arrive.</p>
      <ul className="picker__weeks" aria-label="Next arrival Mondays">
        {mondays.map((m) => (
          <li key={iso(m)}>
            <button type="button" className="picker__week" aria-pressed={!!start && iso(m) === iso(start)} onClick={() => { setStart(m); setMoved(false); }}>
              <span>{m.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
              <span className="picker__to">to {addDays(m, 7).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
            </button>
          </li>
        ))}
      </ul>
      <label className="picker__field">Or pick another Monday
        <input type="date" min={mondays[0] ? iso(mondays[0]) : undefined} value={start ? iso(start) : ""} onChange={onDate} />
      </label>
      {start && (
        <div className="picker__summary" aria-live="polite">
          <p className="picker__dates"><strong>{nice(start)}</strong> to <strong>{nice(end)}</strong></p>
          <p className="small">7 nights, 6 surf lessons, 6 yoga classes, breakfasts and lunches.{moved ? " Weeks start on Mondays, so we moved your date to the next Monday." : ""}</p>
          <a className="btn btn--primary" href={cloudbedsUrl(CLOUDBEDS.retreat, start, end)} target="_blank" rel="noopener">Check availability for this week</a>
        </div>
      )}
      <p className="picker__note small">{PARTNER_NOTE}</p>
    </div>
  );
}

/** Room only: minimum 2 nights, checked here before handing over to the booking engine. */
function RoomPicker() {
  const [inD, setIn] = useState(null);
  const [nights, setNights] = useState(2);
  const [min, setMin] = useState("");
  useEffect(() => { const t = addDays(new Date(), 1); setIn(t); setMin(iso(t)); }, []);
  const out = inD ? addDays(inD, Math.max(2, nights)) : null;
  return (
    <div className="picker">
      <p className="picker__intro">Room only stays are a minimum of 2 nights, with no activity program. Breakfast is available on request.</p>
      <div className="picker__row">
        <label className="picker__field">Check-in
          <input type="date" min={min} value={inD ? iso(inD) : ""} onChange={(e) => e.target.value && setIn(fromIso(e.target.value))} />
        </label>
        <div className="picker__field">
          <span id="nights-label">Nights</span>
          <div className="stepper" role="group" aria-labelledby="nights-label">
            <button type="button" onClick={() => setNights((n) => Math.max(2, n - 1))} aria-label="One night less" disabled={nights <= 2}>−</button>
            <output aria-live="polite">{nights}</output>
            <button type="button" onClick={() => setNights((n) => Math.min(30, n + 1))} aria-label="One night more">+</button>
          </div>
        </div>
      </div>
      {inD && (
        <div className="picker__summary" aria-live="polite">
          <p className="picker__dates"><strong>{nice(inD)}</strong> to <strong>{nice(out)}</strong></p>
          <p className="small">{nights} nights. Check-in from 2 pm, check-out until 11 am.</p>
          <a className="btn btn--primary" href={cloudbedsUrl(CLOUDBEDS.room, inD, out)} target="_blank" rel="noopener">Check availability for these dates</a>
        </div>
      )}
      <p className="picker__note small">{PARTNER_NOTE}</p>
    </div>
  );
}

function HireForm() {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openMail("Private hire enquiry", [
      `Name: ${f.get("name")}`, `Email: ${f.get("email")}`, `Preferred dates: ${f.get("dates") || "-"}`,
      `Group size: ${f.get("size") || "-"}`, "", f.get("message"),
    ]);
    setSent(true);
  };
  return (
    <form className="form" onSubmit={submit}>
      <p className="form__intro">Tell us about your group and dates. We reply by email.</p>
      <div className="form__grid">
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" spellCheck={false} /></label>
        <label>Preferred dates<input name="dates" autoComplete="off" placeholder="e.g. 3 to 10 May…" /></label>
        <label>Group size<input name="size" type="number" inputMode="numeric" autoComplete="off" min="1" max="10" placeholder="Up to 10…" /></label>
        <label className="form__full">Your message<textarea name="message" rows="4" autoComplete="off" placeholder="Your retreat or event, meals, extra beds…" /></label>
      </div>
      <button type="submit" className="btn btn--primary">Write the enquiry email</button>
      {sent && <p className="form__note" role="status">Your email app opened with the enquiry ready. Press send there to reach {CONTACT.email}.</p>}
    </form>
  );
}

function QuestionForm({ subject }) {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openMail(f.get("subject") || "Question", [`From: ${f.get("first")} ${f.get("last")} (${f.get("email")})`, "", f.get("message")]);
    setSent(true);
  };
  return (
    <form className="form" onSubmit={submit} key={subject}>
      <div className="form__grid">
        <label>First name<input name="first" required autoComplete="given-name" /></label>
        <label>Last name<input name="last" required autoComplete="family-name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" spellCheck={false} placeholder="you@example.com…" /></label>
        <label>Subject
          <select name="subject" autoComplete="off" defaultValue={subject || SUBJECTS[0]}>
            {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="form__full">Your message<textarea name="message" rows="5" autoComplete="off" placeholder="Write us a message…" /></label>
      </div>
      <button type="submit" className="btn btn--primary">Write the email</button>
      {sent && <p className="form__note" role="status">Your email app opened with the message ready. Press send there to reach {CONTACT.email}.</p>}
    </form>
  );
}

/** Book page switcher. ?stay=retreat|room|private|question (and &topic=) opens the right tab. */
export default function BookingSwitcher() {
  const [initial, setInitial] = useState(undefined);
  const [subject, setSubject] = useState(undefined);
  const [week, setWeek] = useState(undefined);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const stay = q.get("stay");
    if (["retreat", "room", "private", "question"].includes(stay)) setInitial(stay);
    if (/^\d{4}-\d{2}-\d{2}$/.test(q.get("week") || "")) setWeek(q.get("week"));
    const topic = q.get("topic");
    if (topic && TOPIC_TO_SUBJECT[topic]) setSubject(TOPIC_TO_SUBJECT[topic]);
  }, []);
  const tabs = [
    {
      id: "retreat", label: "Surf & yoga week",
      content: <RetreatPicker week={week} />,
    },
    {
      id: "room", label: "Room only",
      content: <RoomPicker />,
    },
    { id: "private", label: "Private hire", content: <HireForm /> },
    { id: "question", label: "Ask a question", content: <QuestionForm subject={subject} /> },
  ];
  const syncUrl = (id) => {
    const u = new URL(window.location.href);
    u.searchParams.set("stay", id);
    window.history.replaceState(null, "", u.pathname + u.search);
  };
  return <Tabs tabs={tabs} initial={initial} label="How would you like to book?" className="book-tabs" onChange={syncUrl} />;
}
