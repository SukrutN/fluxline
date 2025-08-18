"use client";

import { useEffect, useRef } from "react";
import { scrollToId } from "@/lib/scroll";
import { asset } from "@/lib/asset";
import { silkscreenRaster } from "@/lib/fonts";

function AmbientLoop() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    const tryPlay = () => {
      v.play().catch(() => {});
    };
    if (v.readyState >= 2) tryPlay();
    v.addEventListener("canplay", tryPlay);
    return () => v.removeEventListener("canplay", tryPlay);
  }, []);

  return (
    <video
      ref={videoRef}
      src={asset("/media/hero-loop.mp4")}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
    />
  );
}

export default function Hero() {
  return (
    <div id="signal">
      <div className="hero wide">
        <div className="background-container" aria-hidden="true">
          <AmbientLoop />
        </div>
        <span className="radial-overlay" aria-hidden="true" />
        <span className="gradient-overlay" aria-hidden="true" />

        <p className="eyebrow">
          <span className="mono">Warehouse sorting line</span>
        </p>

        <h1 className={`fluxline-wordmark ${silkscreenRaster.className}`}>
          <span className="hero-wordmark-clip">
            <span className="line-inner">FLUXLINE</span>
          </span>
        </h1>

        <div className="lede">
          <div className="lede-copy">
            <p>
              Fluxline sorts boxes on a conveyor. Four sensors measure each box,
              then the line pushes it into a lane. This page is a live simulation
              you can run. The same rules also exist as a PLC program for OpenPLC.{" "}
              <a
                className="lede-link"
                href="https://github.com/SukrutN/fluxline"
                target="_blank"
                rel="noreferrer"
              >
                Source on GitHub
              </a>
              .
            </p>
          </div>
          <button className="cta" onClick={() => scrollToId("line")}>
            Run the line
          </button>
        </div>
      </div>
    </div>
  );
}