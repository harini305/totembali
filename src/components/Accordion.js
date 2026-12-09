"use client";
import { useId, useRef, useState } from "react";
import { IconChevron } from "./Icons";

/** Accordion: measured height + opacity, 200ms ease-out (the one place a height animation is allowed). */
function Item({ q, children, defaultOpen, level = 3 }) {
  const H = `h${level}`;
  const [open, setOpen] = useState(!!defaultOpen);
  const body = useRef(null);
  const id = useId();
  const toggle = () => {
    const el = body.current;
    if (!el) return setOpen((v) => !v);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open) {
      el.style.height = `${el.scrollHeight}px`;
      requestAnimationFrame(() => { el.style.height = "0px"; });
    } else {
      el.style.height = "0px";
      requestAnimationFrame(() => { el.style.height = `${el.scrollHeight}px`; });
    }
    if (reduce) el.style.height = open ? "0px" : "auto";
    setOpen(!open);
  };
  const onEnd = (e) => { if (e.propertyName === "height" && open) body.current.style.height = "auto"; };
  return (
    <div className={`acc__item${open ? " is-open" : ""}`}>
      <H className="acc__q">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={toggle}>
          <span>{q}</span><IconChevron />
        </button>
      </H>
      <div id={id} ref={body} className="acc__a" role="region" aria-label={q} style={{ height: defaultOpen ? "auto" : "0px" }} onTransitionEnd={onEnd} inert={!open}>
        <div className="acc__inner">{children}</div>
      </div>
    </div>
  );
}

export function AnswerBlocks({ blocks, headingLevel = 4 }) {
  const HB = `h${headingLevel}`;
  const out = []; let list = [];
  const flush = (k) => { if (list.length) { out.push(<ul key={`l${k}`} className="ticks">{list}</ul>); list = []; } };
  blocks.forEach((b, i) => {
    if (b.type === "li") list.push(<li key={i}>{b.text}</li>);
    else { flush(i); out.push(b.type === "h" ? <HB key={i}>{b.text}</HB> : <p key={i}>{b.text}</p>); }
  });
  flush("end");
  return out;
}

export default function Accordion({ items, firstOpen = false, level = 3 }) {
  return (
    <div className="acc">
      {items.map((it, i) => (
        <Item key={it.q} q={it.q} level={level} defaultOpen={firstOpen && i === 0}><AnswerBlocks blocks={it.a} headingLevel={level + 1} /></Item>
      ))}
    </div>
  );
}
