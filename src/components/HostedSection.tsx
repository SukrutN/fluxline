"use client";

import { useEffect, useRef } from "react";
import { reveal } from "@/lib/scroll";
import {
  BUCKETS,
  MAX_MS,
  MEAN_MS,
  MIN_MS,
  REGISTERS,
  RELEASES,
  VERDICTS,
  WALKTHROUGH,
  asSeconds,
} from "@/lib/hosted";
import { WHO_LABEL, plainWalkthroughRow } from "@/lib/walkthroughPlain";

function Histogram() {
  const max = Math.max(1, ...BUCKETS.map((b) => b.count));
  const W = 220;
  const H = 92;
  const bw = W / BUCKETS.length;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: H, display: "block" }} aria-hidden="true">
        <line x1="0" y1={H - 1} x2={W} y2={H - 1} stroke="var(--line)" />
        {BUCKETS.map((b, i) => {
          const h = (b.count / max) * (H - 14);
          return (
            <rect
              key={b.fromMs}
              x={i * bw + 7}
              y={H - 1 - h}
              width={bw - 14}
              height={h}
              fill={b.count === 0 ? "var(--line)" : "var(--ink)"}
            />
          );
        })}
      </svg>
      <div style={{ display: "flex", marginTop: 8 }}>
        {BUCKETS.map((b) => (
          <span
            key={b.fromMs}
            className="mono"
            style={{ flex: 1, textAlign: "center", fontSize: 9, color: "var(--deep-green-250)", letterSpacing: "0.08em" }}
          >
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HostedSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    reveal(ref.current);
    const link = document.getElementById("host-block-link");
    if (link) {
      link.setAttribute(
        "href",
        `${window.location.protocol}//${window.location.hostname}:8092/`
      );
    }
  }, []);

  return (
    <section id="hosted" ref={ref} className="section ledger-paper">
      <div className="wide">
        <header className="chapter" data-reveal>
          <span className="label">Requests</span>
        </header>

        <p className="section-lede" data-reveal>
          A warehouse system can ask the PLC to send the next box to a lane. The
          PLC still measures the box. If the request is wrong, the PLC ignores it
          and uses the measured lane. The panels below are a recorded run of 20
          boxes and 12 requests. On request 8, the warehouse asked for the regular
          lane, but the box was too tall, so it went to the oversize lane. You can
          step through the same logic in the{" "}
          <a className="lede-link" id="host-block-link" href="http://127.0.0.1:8092/">
            request tester
          </a>
          .
        </p>

        <div className="hosted-grid">
          <div className="hosted-latency" data-reveal>
            <p className="metric-big">Time from request to divert</p>
            <Histogram />
            <p className="note">
              Seconds from the warehouse request until the box is pushed off the
              belt ({RELEASES} requests).
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 18 }}>
              {[
                ["Min", asSeconds(MIN_MS)],
                ["Mean", asSeconds(MEAN_MS)],
                ["Max", asSeconds(MAX_MS)],
              ].map(([k, v]) => (
                <div key={k} style={{ borderTop: "1px solid var(--line)", paddingTop: 8 }}>
                  <p className="mono" style={{ color: "var(--ink-muted)", margin: 0 }}>{k}</p>
                  <p className="mono" style={{ fontSize: 13, margin: "4px 0 0", color: "var(--ink)" }}>{v}</p>
                </div>
              ))}
            </div>
            <p className="mono" style={{ color: "var(--deep-green-250)", marginTop: 22, fontSize: 10, lineHeight: 1.7 }}>
              Results: {VERDICTS.accepted} accepted, {VERDICTS.vetoed} overridden
            </p>
          </div>

          <div className="hosted-regs lanes-block" data-reveal>
            <p className="metric-big">PLC registers at the end of the run</p>
            <p className="note" style={{ marginTop: -8, marginBottom: 12 }}>
              These are the Modbus values the warehouse system and PLC share.
              Names match the program map.
            </p>
            {REGISTERS.map((r) => (
              <div className="lane-row" key={r.addr}>
                <span>
                  {r.role}
                  <br />
                  <span style={{ color: "var(--deep-green-250)", fontSize: 9, textTransform: "none", letterSpacing: "0.06em" }}>
                    {r.writer === "host" ? "Warehouse" : "PLC"} · {r.name}
                  </span>
                </span>
                <b style={{ fontVariantNumeric: "tabular-nums" }}>{r.value}</b>
              </div>
            ))}
          </div>

          <div className="hosted-walk" data-reveal>
            <p className="metric-big">What happened on requests 8 and 12</p>
            <p className="note" style={{ marginTop: -8, marginBottom: 12 }}>
              Seconds from the start of the recorded run. Request 8 was overridden.
              Request 12 matched the measurement and was accepted.
            </p>
            <ul className="event-list">
              {WALKTHROUGH.map((w, i) => (
                <li key={`${w.tS}-${i}`}>
                  <span className="t">{w.tS.toFixed(1)}s</span>
                  <span className="kind">{WHO_LABEL[w.who]}</span>
                  <span style={{ flex: 1 }}>{plainWalkthroughRow(w, i)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
