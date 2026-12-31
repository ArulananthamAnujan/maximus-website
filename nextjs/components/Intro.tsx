"use client";

import { useEffect, useRef, useState } from "react";
import { DEST, visitorCountry } from "@/lib/geo";

/* The logo mark alone, without the wordmark beside it. */
const MARK = "<path d=\"M13,24.248H3.414a3.4,3.4,0,0,1-2.73-5.436L12.289,3.23A8.025,8.025,0,0,1,18.724,0h7.8a3.016,3.016,0,0,1,2.433,4.8L15.7,22.88A3.344,3.344,0,0,1,13,24.247Z\" transform=\"translate(-0.004)\" fill=\"#145a8c\"/><path d=\"M164.138,23.786,149.482,4.177A2.613,2.613,0,0,1,151.575,0h8.157a8.735,8.735,0,0,1,7.023,3.542L171.6,10.1a3.346,3.346,0,0,1-.037,4.026l-7.424,9.662Z\" transform=\"translate(-131.669)\" fill=\"#309ad4\"/><path d=\"M143.133,139.69,157.789,159.3a2.613,2.613,0,0,1-2.093,4.177h-8.157a8.735,8.735,0,0,1-7.023-3.542l-4.843-6.554a3.346,3.346,0,0,1,.037-4.026l7.424-9.662Z\" transform=\"translate(-119.347 -123.476)\" fill=\"#cb5d28\"/><path d=\"M246.728,135.7h9.587a3.4,3.4,0,0,1,2.73,5.436l-11.605,15.581a8.025,8.025,0,0,1-6.435,3.23h-7.8a3.016,3.016,0,0,1-2.433-4.8l13.256-18.081a3.344,3.344,0,0,1,2.7-1.367Z\" transform=\"translate(-203.47 -119.95)\" fill=\"#e48e24\"/>";

/* Three boarding rows and the visitor's own. Drawn from the destinations we
   publish a guide for, so the board can never advertise somewhere we do not
   send students. */
const POOL = [
  "CANADA", "UNITED KINGDOM", "AUSTRALIA", "GERMANY", "NEW ZEALAND",
  "MALAYSIA", "SOUTH KOREA", "NETHERLANDS", "FINLAND",
];
const FLIGHTS = ["MX 2014", "MX 3100", "MX 0013"];
const WIDTHS = [14, 7, 8];
const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

type Cell = {
  cell: HTMLSpanElement;
  face: HTMLElement;
  target: string;
  start: number;
  spin: number;
  last: number;
  done: boolean;
};

/**
 * The opening: an airport departures board. Three rows flap through
 * destinations and the last resolves to the visitor's own country, cleared.
 *
 * Plays once per session. A blocking script in the document head decides
 * whether it plays at all (see layout), so a returning visitor never sees it
 * flash before this component mounts, and it never blocks the page when
 * JavaScript is slow or off.
 */
export default function Intro() {
  const host = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!document.documentElement.classList.contains("mx-intro")) {
      setGone(true);
      return;
    }

    const cc = visitorCountry();
    let mine = "YOUR DREAM";
    if (cc && DEST[cc]) mine = DEST[cc][0].toUpperCase();
    else if (cc === "BD") mine = "ANYWHERE";

    /* Never list the visitor's destination twice. */
    const rows: string[][] = POOL.filter((d) => d !== mine)
      .slice(0, 3)
      .map((d, i) => [d, FLIGHTS[i], "BOARDING"]);
    rows.push([mine, "MX 0001", "CLEARED"]);

    const cells: Cell[] = [];
    const frag = document.createDocumentFragment();
    rows.forEach((row, ri) => {
      const r = document.createElement("div");
      r.className = "fx-row" + (ri === rows.length - 1 ? " mine" : "");
      row.forEach((text, ci) => {
        const g = document.createElement("div");
        g.className = "fx-g";
        const padded = (text + "              ").slice(0, WIDTHS[ci]);
        for (let i = 0; i < WIDTHS[ci]; i++) {
          const cell = document.createElement("span");
          cell.className = "fx-c";
          const face = document.createElement("i");
          face.textContent = " ";
          cell.appendChild(face);
          g.appendChild(cell);
          cells.push({
            cell, face, target: padded[i],
            start: 420 + ri * 210 + ci * 90 + i * 26,
            spin: 420 + i * 16, last: 0, done: false,
          });
        }
        r.appendChild(g);
      });
      frag.appendChild(r);
    });
    host.current?.replaceChildren(frag);

    /* One loop drives every cell, rather than one loop each. */
    let t0: number | null = null;
    let raf = 0;
    const tick = (now: number) => {
      if (t0 === null) t0 = now;
      const e = now - t0;
      let live = false;
      for (const c of cells) {
        if (c.done) continue;
        live = true;
        if (e < c.start) continue;
        if (e > c.start + c.spin) {
          c.face.textContent = c.target;
          c.cell.classList.remove("flip");
          if (c.target !== " ") c.cell.classList.add("flip");
          c.done = true;
          continue;
        }
        if (now - c.last > 46) {
          c.last = now;
          c.face.textContent =
            c.target === " " ? " " : CHARSET[(Math.random() * CHARSET.length) | 0];
          c.cell.classList.remove("flip");
          void c.cell.offsetWidth;
          c.cell.classList.add("flip");
        }
      }
      if (live) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    let closed = false;
    const timers: number[] = [];
    const close = () => {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.documentElement.classList.remove("mx-intro");
      document.body.classList.remove("intro-on");
      setLeaving(true);
      timers.push(window.setTimeout(() => setGone(true), 1050));
    };

    timers.push(window.setTimeout(close, 3400));
    timers.push(window.setTimeout(close, 7500)); /* failsafe */

    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((ev) =>
      window.addEventListener(ev, close, { once: true, passive: true })
    );
    root.current?.querySelector(".fx-skip")?.addEventListener("click", close);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      events.forEach((ev) => window.removeEventListener(ev, close));
      document.documentElement.classList.remove("mx-intro");
      document.body.classList.remove("intro-on");
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} id="intro" className={"intro" + (leaving ? " go" : "")}>
      <div className="fx-bg" />
      <div className="fx-wrap">
        <div className="fx-top">
          <svg
            className="fx-mark"
            viewBox="0 0 56.4 40.1"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: MARK }}
          />
          <span className="fx-brand">MAXIMUS</span>
          <span className="fx-dot" aria-hidden="true" />
          <span className="fx-dep">
            <b>International</b> Departures
          </span>
          <span className="fx-apt">Hazrat Shahjalal &middot; DAC</span>
        </div>

        <div
          className="fx-board"
          role="img"
          aria-label="Departures board showing Maximus students flying to study abroad"
        >
          <div className="fx-cols">
            <span>Destination</span>
            <span>Flight</span>
            <span>Status</span>
          </div>
          <div className="fx-rows" ref={host} />
        </div>

        <p className="fx-line">Experience Your Global Dream</p>
      </div>

      <button type="button" className="fx-skip">
        Skip
      </button>
    </div>
  );
}
