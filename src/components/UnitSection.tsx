// 06 · UNIT, the operating rules, the closing theater, and the sign-off.

import ClosingTheater from "@/components/ClosingTheater";
import Reveal from "@/components/Reveal";
import { silkscreenRaster } from "@/lib/fonts";

const SPECS: Array<[string, React.ReactNode]> = [
  [
    "Routing",
    "At the scale (LC-04) the PLC checks height, then metal, then weight. 165 mm or taller goes to oversize (L03). Steel goes to L02. Under 2 kg or over 12 kg goes to reject (RJ). Everything else goes to the regular lane (L01). The limits live in engine/program/fluxline.st.",
  ],
  [
    "Sensors",
    "Photo-eye PE-01 sees the box, height sensor HS-02 measures it, metal probe ID-03 checks for steel, and scale LC-04 weighs it. The lane is chosen at the scale.",
  ],
  [
    "Gates",
    "RJ, L01, L02, and L03 are the push-off gates. Each gate opens early enough to be ready before the box arrives, so the pusher does not clip the box.",
  ],
  [
    "Faults",
    "Use Simulate jam to block a sensor. If the jam lasts more than 8 seconds, the PLC trips the emergency stop. Reset clears a jam or E-stop so the belt can run again.",
  ],
  [
    "Stats",
    "The Stats section shows OEE, boxes per minute, counts per lane, and a timestamped event log while the belt runs.",
  ],
  [
    "Code",
    <span key="about">
      Browser simulation and PLC program:{" "}
      <a
        className="lede-link"
        href="https://github.com/SukrutN/fluxline"
        target="_blank"
        rel="noreferrer"
      >
        github.com/SukrutN/fluxline
      </a>
      . The PLC code is Structured Text in engine/program/.
    </span>,
  ],
];

export default function UnitSection() {
  return (
    <>
      <section id="unit" className="section">
        <Reveal>
          <div className="wide">
            <header className="chapter" data-reveal>
              <span className="label">Rules</span>
            </header>

            <p className="section-lede" data-reveal>
              How the line picks a lane, how the sensors are ordered, and what
              happens when something jams. You can watch the same behavior on the
              live line above.
            </p>

            <div className="spec-table" data-reveal-stagger>
              {SPECS.map(([k, v]) => (
                <div className="row" key={k}>
                  <span className="k">{k}</span>
                  <span className="v">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <ClosingTheater />

      <footer>
        <div className="foot-badge" aria-hidden="true">
          <span className="chip-item">IEC 61131-3:2025</span>
          <span className="chip-label">Structured Text</span>
        </div>
        <div className="wide foot-grid">
          <div>
            <p className={`signoff fluxline-wordmark ${silkscreenRaster.className}`}>
              FLUXLINE&#174;
              <br />
              <span className="signoff-sub">Warehouse sorting line</span>
            </p>
          </div>
          <div className="mono" style={{ textAlign: "right", lineHeight: 2 }}>
            <span>FLUXLINE&#174;</span>
            <small>
              <a
                className="lede-link"
                href="https://github.com/SukrutN/fluxline"
                target="_blank"
                rel="noreferrer"
              >
                Source on GitHub
              </a>
            </small>
            <small>&#169; 2026 Sukrut Nadigotti</small>
          </div>
        </div>
      </footer>
    </>
  );
}
