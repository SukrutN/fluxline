"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { scrollToId } from "@/lib/scroll";
import BandsBackdrop from "@/components/BandsBackdrop";

export default function ClosingTheater() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = ref.current?.querySelector(".closing-sticky");
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            stage?.classList.toggle("is-open", self.progress > 0.5);
          },
          onLeaveBack: () => {
            stage?.classList.remove("is-open");
          },
        },
      });
      tl.fromTo(
        ".closing .closing-content",
        { yPercent: 16 },
        { yPercent: 0, duration: 1, ease: "none" }
      ).fromTo(
        ".closing .closure",
        { scaleY: 0 },
        { scaleY: 1, duration: 0.35, ease: "none" },
        0.55
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="closing" ref={ref} aria-label="Closing">
      <div className="closing-masked">
        <div className="closing-sticky">
          <BandsBackdrop />
          <span className="radial-overlay" aria-hidden="true" />
          <span className="gradient-overlay" aria-hidden="true" />
          <div className="closing-content">
            <h2 className="line1">The PLC program is in the repo</h2>
            <p className="closing-desc">
              The same sensors, lanes, and warehouse-request rules are written in
              Structured Text under engine/program/. Load that file onto OpenPLC
              if you want to run the logic on a controller.
            </p>
            <button className="cta" onClick={() => scrollToId("line")}>
              Back to the line
            </button>
            <span className="closure" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}